import type { Locale } from "@/lib/i18n/locales";
import { isLocale, NON_DEFAULT_LOCALES } from "@/lib/i18n/locales";

export type RoutePath =
  | "/"
  | "/industries"
  | "/project"
  | "/ecosystem"
  | "/breakdown"
  | "/contact";

export const ROUTE_PATHS: readonly RoutePath[] = [
  "/",
  "/industries",
  "/project",
  "/ecosystem",
  "/breakdown",
  "/contact",
] as const;

const NON_DEFAULT_PREFIX = new RegExp(
  `^/(${NON_DEFAULT_LOCALES.join("|")})(?=/|$)`,
);

export function localizePath(path: string, locale: Locale): string {
  const stripped = stripLocalePrefix(path);
  if (locale === "en") {
    return stripped;
  }
  if (stripped === "/") {
    return `/${locale}`;
  }
  return `/${locale}${stripped}`;
}

export function stripLocalePrefix(pathname: string): RoutePath {
  const withoutLocale = pathname.replace(NON_DEFAULT_PREFIX, "") || "/";
  const normalized =
    withoutLocale.startsWith("/") ? withoutLocale : `/${withoutLocale}`;

  switch (normalized) {
    case "/":
    case "/industries":
    case "/project":
    case "/ecosystem":
    case "/breakdown":
    case "/contact":
      return normalized;
    default:
      return "/";
  }
}

export function extractLocaleFromPathname(pathname: string): Locale {
  const match = pathname.match(NON_DEFAULT_PREFIX);
  if (match && isLocale(match[1])) {
    return match[1];
  }
  return "en";
}

export function buildHreflangAlternates(
  routePath: RoutePath,
  absoluteUrl: (path: string) => string,
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const entry of [
    { hreflang: "en-US", locale: "en" as Locale },
    { hreflang: "es", locale: "es" as Locale },
    { hreflang: "pt", locale: "pt" as Locale },
    { hreflang: "fr", locale: "fr" as Locale },
    { hreflang: "de", locale: "de" as Locale },
    { hreflang: "it", locale: "it" as Locale },
    { hreflang: "nl", locale: "nl" as Locale },
    { hreflang: "fi", locale: "fi" as Locale },
    { hreflang: "sv", locale: "sv" as Locale },
    { hreflang: "ga", locale: "ga" as Locale },
    { hreflang: "cs", locale: "cs" as Locale },
    { hreflang: "pl", locale: "pl" as Locale },
    { hreflang: "ru", locale: "ru" as Locale },
  ]) {
    languages[entry.hreflang] = absoluteUrl(
      localizePath(routePath, entry.locale),
    );
  }
  languages["x-default"] = absoluteUrl(localizePath(routePath, "en"));
  return languages;
}