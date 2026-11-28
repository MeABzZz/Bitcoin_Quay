"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import type { Locale } from "@/lib/i18n/locales";
import { LOCALE_LIST, LOCALE_META } from "@/lib/i18n/locales";
import {
  extractLocaleFromPathname,
  localizePath,
  stripLocalePrefix,
} from "@/lib/i18n/paths";

type LanguageSwitcherProps = {
  variant: "hero" | "header" | "footer";
  heroLabel: string;
  heroAriaLabel: string;
  headerAriaLabel: string;
  headerMenuId: string;
  footerAriaLabel: string;
};

export function LanguageSwitcher({
  variant,
  heroLabel,
  heroAriaLabel,
  headerAriaLabel,
  headerMenuId,
  footerAriaLabel,
}: LanguageSwitcherProps) {
  const pathname = usePathname() ?? "/";
  const activeLocale = extractLocaleFromPathname(pathname);
  const basePath = stripLocalePrefix(pathname);
  const reactId = useId();
  const menuId = headerMenuId || reactId;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (variant === "hero") {
    return (
      <nav className="lang-switcher-hero" aria-label={heroAriaLabel}>
        <span className="lang-switcher-hero-label">{heroLabel}</span>
        <ul className="lang-switcher-hero-list">
          {LOCALE_LIST.map((item) => (
            <li key={item.code}>
              <Link
                href={localizePath(basePath, item.code)}
                lang={item.htmlLang}
                hrefLang={item.hreflang}
                aria-current={item.code === activeLocale ? "page" : undefined}
                className={
                  item.code === activeLocale
                    ? "lang-pill lang-pill-active"
                    : "lang-pill"
                }
              >
                {item.endonym}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  if (variant === "footer") {
    return (
      <nav className="lang-switcher-footer" aria-label={footerAriaLabel}>
        <p className="lang-switcher-footer-title">{heroLabel}</p>
        <ul className="lang-switcher-footer-list">
          {LOCALE_LIST.map((item) => (
            <li key={item.code}>
              <Link
                href={localizePath(basePath, item.code)}
                lang={item.htmlLang}
                hrefLang={item.hreflang}
                aria-current={item.code === activeLocale ? "page" : undefined}
              >
                {item.endonym}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  const activeMeta = LOCALE_META[activeLocale as Locale];

  return (
    <div className="lang-switcher-header">
      <button
        type="button"
        className="lang-switcher-trigger"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={headerAriaLabel}
        onClick={() => setOpen((value) => !value)}
      >
        {activeMeta.code.toUpperCase()} · {activeMeta.endonym}
      </button>
      {open ? (
        <div id={menuId} className="lang-switcher-menu" role="listbox">
          {LOCALE_LIST.map((item) => (
            <Link
              key={item.code}
              href={localizePath(basePath, item.code)}
              lang={item.htmlLang}
              hrefLang={item.hreflang}
              className="lang-switcher-item"
              aria-current={item.code === activeLocale ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.endonym}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}