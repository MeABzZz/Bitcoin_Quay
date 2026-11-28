import { writeFileSync } from "node:fs";

import { enDictionary } from "../lib/i18n/dictionaries/en";

function collect(v: unknown, acc: string[]): void {
  if (typeof v === "string") {
    acc.push(v);
    return;
  }
  if (Array.isArray(v)) {
    for (const item of v) {
      collect(item, acc);
    }
    return;
  }
  if (v && typeof v === "object") {
    for (const item of Object.values(v)) {
      collect(item, acc);
    }
  }
}

const strings: string[] = [];
collect(enDictionary, strings);
const unique = [...new Set(strings)].sort((a, b) => a.localeCompare(b));

writeFileSync(
  new URL("./string-catalog.json", import.meta.url),
  `${JSON.stringify(unique, null, 2)}\n`,
);

console.log(`Wrote ${unique.length} strings to string-catalog.json`);