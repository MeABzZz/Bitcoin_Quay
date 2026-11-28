import type { MetadataRoute } from "next";

import { SITE_DATE_MODIFIED, absoluteUrl } from "@/lib/copy";
import type { Locale } from "@/lib/i18n/locales";
import { LOCALES } from "@/lib/i18n/locales";
import { buildHreflangAlternates, localizePath, ROUTE_PATHS } from "@/lib/i18n/paths";
import { getAllRoutes } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    const routes = getAllRoutes(locale);
    for (const route of routes) {
      const routePath = route.path === "/" ? "/" : (route.path as (typeof ROUTE_PATHS)[number]);
      entries.push({
        url: absoluteUrl(localizePath(route.path, locale)),
        lastModified: SITE_DATE_MODIFIED,
        changeFrequency: route.changeFrequency,
        priority:
          locale === "en"
            ? route.sitemapPriority
            : Number((route.sitemapPriority * 0.95).toFixed(2)),
        alternates: {
          languages: buildHreflangAlternates(routePath, absoluteUrl),
        },
      });
    }
  }

  return entries;
}