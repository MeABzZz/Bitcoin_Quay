import Link from "next/link";
import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/locales";
import { localizePath } from "@/lib/i18n/paths";
import { COMMONS_URL, UPSTREAM_REPO_URL } from "@/lib/copy";

type ShellProps = {
  locale: Locale;
  children: ReactNode;
};

export function Shell({ locale, children }: ShellProps) {
  const dict = getDictionary(locale);
  const { shell, switcher } = dict;

  const nav = [
    { href: localizePath("/", locale), label: shell.nav.home },
    { href: localizePath("/industries", locale), label: shell.nav.industries },
    { href: localizePath("/project", locale), label: shell.nav.project },
    { href: localizePath("/ecosystem", locale), label: shell.nav.ecosystem },
    { href: localizePath("/breakdown", locale), label: shell.nav.breakdown },
    { href: localizePath("/contact", locale), label: shell.nav.contact },
  ];

  return (
    <div className="shell">
      <a className="skip-link" href="#main-content">
        {shell.skipLink}
      </a>
      <header className="bar">
        <div className="container bar-inner">
          <Link className="wordmark" href={localizePath("/", locale)}>
            {shell.wordmarkBitcoin} <span>{shell.wordmarkQuay}</span>
          </Link>
          <nav aria-label={shell.nav.home}>
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher
            variant="header"
            heroLabel={switcher.heroLabel}
            heroAriaLabel={switcher.heroAriaLabel}
            headerAriaLabel={switcher.headerAriaLabel}
            headerMenuId={switcher.headerMenuId}
            footerAriaLabel={switcher.footerAriaLabel}
          />
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer className="foot">
        <div className="container foot-inner">
          <div className="foot-meta">
            <p className="foot-brand">{shell.footBrand}</p>
            <p className="foot-notice">{shell.footNotice}</p>
          </div>
          <nav className="foot-links" aria-label={shell.footLinks.contact}>
            <Link href={localizePath("/industries", locale)}>
              {shell.footLinks.industries}
            </Link>
            <Link href={localizePath("/project", locale)}>
              {shell.footLinks.project}
            </Link>
            <Link href={localizePath("/ecosystem", locale)}>
              {shell.footLinks.ecosystem}
            </Link>
            <Link href={localizePath("/breakdown", locale)}>
              {shell.footLinks.breakdown}
            </Link>
            <Link href={localizePath("/contact", locale)}>
              {shell.footLinks.contact}
            </Link>
            <a href={COMMONS_URL} target="_blank" rel="noopener noreferrer">
              {shell.footLinks.commons} ↗
            </a>
            <a href="/sitemap.xml">{shell.footLinks.sitemap}</a>
            <a
              href={
                locale === "en" ? "/llms.txt" : `/${locale}/llms.txt`
              }
            >
              {shell.footLinks.llms}
            </a>
          </nav>
          <LanguageSwitcher
            variant="footer"
            heroLabel={switcher.heroLabel}
            heroAriaLabel={switcher.heroAriaLabel}
            headerAriaLabel={switcher.headerAriaLabel}
            headerMenuId={switcher.headerMenuId}
            footerAriaLabel={switcher.footerAriaLabel}
          />
        </div>
      </footer>
    </div>
  );
}