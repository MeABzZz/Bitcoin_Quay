import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import type { Locale } from "../lib/i18n/locales";
import { LOCALES, NON_DEFAULT_LOCALES } from "../lib/i18n/locales";
import type { RouteKey, SiteDictionary } from "../lib/i18n/types";
import { enDictionary } from "../lib/i18n/dictionaries/en";

const PRESERVE_FIELD_NAMES = new Set([
  "key",
  "slug",
  "path",
  "locale",
  "difficulty",
  "difficultyScore",
  "rank",
  "changeFrequency",
  "sitemapPriority",
  "programmingLanguage",
  "domain",
  "headword",
  "termCode",
]);

const ROUTE_KEYS = new Set<RouteKey>([
  "home",
  "industries",
  "project",
  "ecosystem",
  "breakdown",
  "contact",
]);

const scriptDir = dirname(fileURLToPath(import.meta.url));

type PhraseTable = Record<string, Record<string, string>>;

function shouldPreserveString(value: string, fieldKey?: string): boolean {
  if (fieldKey && PRESERVE_FIELD_NAMES.has(fieldKey)) {
    return true;
  }
  if (ROUTE_KEYS.has(value as RouteKey)) {
    return true;
  }
  if (LOCALES.includes(value as Locale)) {
    return true;
  }
  if (/^\/[a-z0-9-]*$/.test(value)) {
    return true;
  }
  if (/^https?:\/\//.test(value)) {
    return true;
  }
  if (value === "weekly" || value === "monthly") {
    return true;
  }
  return false;
}

function translateTree(
  value: unknown,
  phraseTable: Record<string, string>,
  locale: Locale,
  fieldKey?: string,
): unknown {
  if (typeof value === "string") {
    if (shouldPreserveString(value, fieldKey)) {
      return value;
    }
    const translated = phraseTable[value];
    if (!translated) {
      throw new Error(
        `Missing ${locale} translation for: ${value.slice(0, 120)}`,
      );
    }
    return translated.trim();
  }
  if (Array.isArray(value)) {
    return value.map((item) => translateTree(item, phraseTable, locale));
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        translateTree(item, phraseTable, locale, key),
      ]),
    );
  }
  return value;
}

function buildDictionary(
  locale: Locale,
  phraseTable: Record<string, string>,
): SiteDictionary {
  const translated = translateTree(
    enDictionary,
    phraseTable,
    locale,
  ) as SiteDictionary;
  translated.locale = locale;
  return translated;
}

function writeDictionaryFile(locale: Locale, dictionary: SiteDictionary): void {
  const outDir = join(scriptDir, "..", "lib", "i18n", "dictionaries");
  const body = `import type { SiteDictionary } from "@/lib/i18n/types";

export const ${locale}Dictionary: SiteDictionary = ${JSON.stringify(dictionary, null, 2)} as SiteDictionary;
`;
  writeFileSync(join(outDir, `${locale}.ts`), body, "utf8");
}

const phraseTables = JSON.parse(
  readFileSync(join(scriptDir, "phrase-tables.json"), "utf8"),
) as PhraseTable;

mkdirSync(join(scriptDir), { recursive: true });

for (const locale of NON_DEFAULT_LOCALES) {
  const table = phraseTables[locale];
  if (!table) {
    throw new Error(`Missing phrase table for ${locale}`);
  }
  const dictionary = buildDictionary(locale, table);
  writeDictionaryFile(locale, dictionary);
  console.log(`Wrote ${locale}.ts`);
}