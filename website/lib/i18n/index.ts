import type { Locale } from "@/lib/i18n/locales";
import { enDictionary } from "@/lib/i18n/dictionaries/en";
import type { SiteDictionary } from "@/lib/i18n/types";

import { csDictionary } from "@/lib/i18n/dictionaries/cs";
import { deDictionary } from "@/lib/i18n/dictionaries/de";
import { esDictionary } from "@/lib/i18n/dictionaries/es";
import { fiDictionary } from "@/lib/i18n/dictionaries/fi";
import { frDictionary } from "@/lib/i18n/dictionaries/fr";
import { gaDictionary } from "@/lib/i18n/dictionaries/ga";
import { itDictionary } from "@/lib/i18n/dictionaries/it";
import { nlDictionary } from "@/lib/i18n/dictionaries/nl";
import { plDictionary } from "@/lib/i18n/dictionaries/pl";
import { ptDictionary } from "@/lib/i18n/dictionaries/pt";
import { ruDictionary } from "@/lib/i18n/dictionaries/ru";
import { svDictionary } from "@/lib/i18n/dictionaries/sv";

export function getDictionary(locale: Locale): SiteDictionary {
  switch (locale) {
    case "en":
      return enDictionary;
    case "es":
      return esDictionary;
    case "pt":
      return ptDictionary;
    case "fr":
      return frDictionary;
    case "de":
      return deDictionary;
    case "it":
      return itDictionary;
    case "nl":
      return nlDictionary;
    case "fi":
      return fiDictionary;
    case "sv":
      return svDictionary;
    case "ga":
      return gaDictionary;
    case "cs":
      return csDictionary;
    case "pl":
      return plDictionary;
    case "ru":
      return ruDictionary;
    default: {
      const _exhaustive: never = locale;
      return _exhaustive;
    }
  }
}

export type {
  DifficultyTier,
  FaqItem,
  GlossaryTerm,
  IndustrySector,
  RouteKey,
  RouteSeo,
  SiteDictionary,
} from "@/lib/i18n/types";