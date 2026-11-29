import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import type { RouteKey } from "../lib/i18n/types";
import { LOCALES, NON_DEFAULT_LOCALES, type Locale } from "../lib/i18n/locales";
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

function collectPhrases(
  value: unknown,
  out: Set<string>,
  fieldKey?: string,
): void {
  if (typeof value === "string") {
    if (!shouldPreserveString(value, fieldKey)) {
      out.add(value);
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      collectPhrases(item, out);
    }
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      collectPhrases(item, out, key);
    }
  }
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const tablePath = join(scriptDir, "phrase-tables.json");

const phrases = new Set<string>();
collectPhrases(enDictionary, phrases);

const tables = JSON.parse(readFileSync(tablePath, "utf8")) as Record<
  string,
  Record<string, string>
>;

let added = 0;
for (const locale of NON_DEFAULT_LOCALES) {
  const table = tables[locale];
  if (!table) {
    throw new Error(`Missing phrase table for ${locale}`);
  }
  for (const phrase of phrases) {
    if (!table[phrase]) {
      table[phrase] = phrase;
      added += 1;
    }
  }
}

writeFileSync(tablePath, `${JSON.stringify(tables, null, 2)}\n`, "utf8");
console.log(`Backfilled ${added} missing phrase entries across locales.`);