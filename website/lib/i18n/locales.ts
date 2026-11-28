export const LOCALES = [
  "en",
  "es",
  "pt",
  "fr",
  "de",
  "it",
  "nl",
  "fi",
  "sv",
  "ga",
  "cs",
  "pl",
  "ru",
] as const;

export type Locale = (typeof LOCALES)[number];

export type NonDefaultLocale = Exclude<Locale, "en">;

export const NON_DEFAULT_LOCALES = LOCALES.filter(
  (code): code is NonDefaultLocale => code !== "en",
);

export type LocaleMeta = {
  code: Locale;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  endonym: string;
  usesCyrillic: boolean;
};

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: "en",
    htmlLang: "en-US",
    hreflang: "en-US",
    ogLocale: "en_US",
    endonym: "English (US)",
    usesCyrillic: false,
  },
  es: {
    code: "es",
    htmlLang: "es",
    hreflang: "es",
    ogLocale: "es_ES",
    endonym: "Español",
    usesCyrillic: false,
  },
  pt: {
    code: "pt",
    htmlLang: "pt",
    hreflang: "pt",
    ogLocale: "pt_PT",
    endonym: "Português",
    usesCyrillic: false,
  },
  fr: {
    code: "fr",
    htmlLang: "fr",
    hreflang: "fr",
    ogLocale: "fr_FR",
    endonym: "Français",
    usesCyrillic: false,
  },
  de: {
    code: "de",
    htmlLang: "de",
    hreflang: "de",
    ogLocale: "de_DE",
    endonym: "Deutsch",
    usesCyrillic: false,
  },
  it: {
    code: "it",
    htmlLang: "it",
    hreflang: "it",
    ogLocale: "it_IT",
    endonym: "Italiano",
    usesCyrillic: false,
  },
  nl: {
    code: "nl",
    htmlLang: "nl",
    hreflang: "nl",
    ogLocale: "nl_NL",
    endonym: "Nederlands",
    usesCyrillic: false,
  },
  fi: {
    code: "fi",
    htmlLang: "fi",
    hreflang: "fi",
    ogLocale: "fi_FI",
    endonym: "Suomi",
    usesCyrillic: false,
  },
  sv: {
    code: "sv",
    htmlLang: "sv",
    hreflang: "sv",
    ogLocale: "sv_SE",
    endonym: "Svenska",
    usesCyrillic: false,
  },
  ga: {
    code: "ga",
    htmlLang: "ga",
    hreflang: "ga",
    ogLocale: "ga_IE",
    endonym: "Gaeilge",
    usesCyrillic: false,
  },
  cs: {
    code: "cs",
    htmlLang: "cs",
    hreflang: "cs",
    ogLocale: "cs_CZ",
    endonym: "Čeština",
    usesCyrillic: false,
  },
  pl: {
    code: "pl",
    htmlLang: "pl",
    hreflang: "pl",
    ogLocale: "pl_PL",
    endonym: "Polski",
    usesCyrillic: false,
  },
  ru: {
    code: "ru",
    htmlLang: "ru",
    hreflang: "ru",
    ogLocale: "ru_RU",
    endonym: "Русский",
    usesCyrillic: true,
  },
};

export const LOCALE_LIST = LOCALES.map((code) => LOCALE_META[code]);

export const AVAILABLE_LANGUAGE_TAGS = LOCALES.map(
  (code) => LOCALE_META[code].htmlLang,
);

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return isLocale(value) && value !== "en";
}