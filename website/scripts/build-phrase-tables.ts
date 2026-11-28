import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { NON_DEFAULT_LOCALES } from "../lib/i18n/locales";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const phraseTablesPath = join(scriptDir, "phrase-tables.json");
const SPLIT = "\n___SPLIT___\n";
const BATCH_SIZE = 20;
const BATCH_GAP_MS = 2_400;

const LOCALE_TARGETS: Record<string, string> = {
  es: "es",
  pt: "pt",
  fr: "fr",
  de: "de",
  it: "it",
  nl: "nl",
  fi: "fi",
  sv: "sv",
  ga: "ga",
  cs: "cs",
  pl: "pl",
  ru: "ru",
};

const catalog: string[] = JSON.parse(
  readFileSync(join(scriptDir, "string-catalog.json"), "utf8"),
) as string[];

const MAX_ATTEMPTS = 8;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function translateGoogleBatch(
  texts: string[],
  target: string,
): Promise<string[]> {
  const url = new URL(
    "https://translate.googleapis.com/translate_a/single",
  );
  url.searchParams.set("client", "gtx");
  url.searchParams.set("sl", "en");
  url.searchParams.set("tl", target);
  url.searchParams.set("dt", "t");
  url.searchParams.set("q", texts.join(SPLIT));

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`google:${response.status}`);
  }
  const data = (await response.json()) as unknown;
  const first = Array.isArray(data) ? data[0] : null;
  if (!Array.isArray(first)) {
    throw new Error("google:bad-payload");
  }
  const combined = first.map((row) => (Array.isArray(row) ? row[0] : "")).join("");
  const parts = combined.split("___SPLIT___");
  if (parts.length !== texts.length) {
    throw new Error(
      `google:split-mismatch expected ${texts.length} got ${parts.length}`,
    );
  }
  return parts;
}

async function translateMyMemoryBatch(
  texts: string[],
  target: string,
): Promise<string[]> {
  const out: string[] = [];
  for (const text of texts) {
    const url = new URL("https://api.mymemory.translated.net/get");
    url.searchParams.set("q", text);
    url.searchParams.set("langpair", `en|${target}`);
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`mymemory:${response.status}`);
    }
    const data = (await response.json()) as {
      responseData?: { translatedText?: string };
    };
    const translated = data.responseData?.translatedText;
    if (!translated) {
      throw new Error("mymemory:empty");
    }
    out.push(translated);
    await sleep(350);
  }
  return out;
}

async function translateBatch(
  texts: string[],
  target: string,
): Promise<string[]> {
  if (texts.length === 0) {
    return [];
  }

  if (texts.length === 1) {
    return [await translateSingleWithRetry(texts[0] ?? "", target)];
  }

  let lastError: unknown;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    try {
      return await translateGoogleBatch(texts, target);
    } catch (error) {
      lastError = error;
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes("split-mismatch") && texts.length > 1) {
        const mid = Math.ceil(texts.length / 2);
        const left = await translateBatch(texts.slice(0, mid), target);
        const right = await translateBatch(texts.slice(mid), target);
        return [...left, ...right];
      }
      if (message.includes("google:429") || message.includes("google:503")) {
        await sleep(8_000 + attempt * 4_000);
        continue;
      }
      await sleep(2_000 * 2 ** attempt);
    }
  }

  if (texts.length > 1) {
    const mid = Math.ceil(texts.length / 2);
    const left = await translateBatch(texts.slice(0, mid), target);
    const right = await translateBatch(texts.slice(mid), target);
    return [...left, ...right];
  }

  throw lastError instanceof Error
    ? lastError
    : new Error(`translate failed for ${target}`);
}

async function translateSingleWithRetry(
  text: string,
  target: string,
): Promise<string> {
  if (!text.trim()) {
    return text;
  }

  let lastError: unknown;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    try {
      const [value] = await translateGoogleBatch([text], target);
      return value ?? text;
    } catch (error) {
      lastError = error;
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes("google:429") || message.includes("google:503")) {
        await sleep(10_000 + attempt * 5_000);
        try {
          const [value] = await translateMyMemoryBatch([text], target);
          return value ?? text;
        } catch (fallbackError) {
          lastError = fallbackError;
        }
        continue;
      }
      await sleep(2_000 * 2 ** attempt);
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error(`translate failed for ${target}`);
}

function loadPhraseTables(): Record<string, Record<string, string>> {
  if (!existsSync(phraseTablesPath)) {
    return {};
  }
  return JSON.parse(readFileSync(phraseTablesPath, "utf8")) as Record<
    string,
    Record<string, string>
  >;
}

function savePhraseTables(
  phraseTables: Record<string, Record<string, string>>,
): void {
  writeFileSync(
    phraseTablesPath,
    `${JSON.stringify(phraseTables, null, 2)}\n`,
    "utf8",
  );
}

function isLocaleComplete(table: Record<string, string> | undefined): boolean {
  if (!table) {
    return false;
  }
  return catalog.every((key) => typeof table[key] === "string" && table[key]);
}

async function buildLocaleTable(
  locale: string,
  target: string,
  phraseTables: Record<string, Record<string, string>>,
): Promise<void> {
  const table: Record<string, string> = { ...(phraseTables[locale] ?? {}) };
  const pending = catalog.filter((key) => !table[key]);

  for (let i = 0; i < pending.length; i += BATCH_SIZE) {
    const slice = pending.slice(i, i + BATCH_SIZE);
    const translated = await translateBatch(slice, target);
    slice.forEach((source, index) => {
      table[source] = translated[index] ?? source;
    });
    const done =
      catalog.length - pending.length + Math.min(i + BATCH_SIZE, pending.length);
    console.log(`  ${locale}: ${done}/${catalog.length}`);
    phraseTables[locale] = table;
    savePhraseTables(phraseTables);
    await sleep(BATCH_GAP_MS);
  }
}

async function main(): Promise<void> {
  const phraseTables = loadPhraseTables();

  for (const locale of NON_DEFAULT_LOCALES) {
    if (isLocaleComplete(phraseTables[locale])) {
      console.log(`Skipping ${locale} (already complete)`);
      continue;
    }

    const target = LOCALE_TARGETS[locale];
    console.log(`Building phrase table for ${locale}...`);
    await buildLocaleTable(locale, target, phraseTables);
    console.log(`Saved ${locale} (${catalog.length} strings)`);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});