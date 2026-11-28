import Link from "next/link";

import { IndustryConstellation } from "@/components/industry-constellation";
import { JsonLd } from "@/components/json-ld";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MailtoCta } from "@/components/mailto-cta";
import { QuayLexiconStrip } from "@/components/quay-lexicon-strip";
import { buildLocalizedMailtos, COMMONS_URL } from "@/lib/copy";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/locales";
import { localizePath } from "@/lib/i18n/paths";
import { homeJsonLd } from "@/lib/json-ld";

type HomeViewProps = {
  locale: Locale;
};

export function HomeView({ locale }: HomeViewProps) {
  const dict = getDictionary(locale);
  const { home, switcher, industries, nonCertificationNotice } = dict;
  const mailtos = buildLocalizedMailtos(dict, locale);

  return (
    <>
      <JsonLd data={homeJsonLd(locale)} />

      <section className="section hero">
        <div className="container hero-layout">
          <LanguageSwitcher
            variant="hero"
            heroLabel={switcher.heroLabel}
            heroAriaLabel={switcher.heroAriaLabel}
            headerAriaLabel={switcher.headerAriaLabel}
            headerMenuId={switcher.headerMenuId}
            footerAriaLabel={switcher.footerAriaLabel}
          />
          <div className="hero-copy">
            <p className="kicker">{home.hero.kicker}</p>
            <h1>{home.hero.title}</h1>
            <p className="hero-subtitle">{home.hero.subtitle}</p>
            <p className="lede">{home.hero.catchphrase}</p>
            <div className="cta-row">
              <Link className="action" href={localizePath("/industries", locale)}>
                {home.hero.ctaUsersLabel}
              </Link>
              <Link
                className="action action-secondary"
                href={localizePath("/project", locale)}
              >
                {home.hero.ctaContributorsLabel}
              </Link>
            </div>
          </div>
          <IndustryConstellation locale={locale} />
        </div>
      </section>

      <QuayLexiconStrip locale={locale} />

      <section className="section section-divider">
        <div className="container narrow">
          <p className="kicker">{home.helloWorld.kicker}</p>
          <h2>{home.helloWorld.heading}</h2>
          {home.helloWorld.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="peek-ahead">{home.helloWorld.peekAhead}</p>
        </div>
      </section>

      <section id="cu-updates" className="section section-divider">
        <div className="container narrow">
          <p className="kicker">{home.sneakPeek.kicker}</p>
          <h2>{home.sneakPeek.heading}</h2>
          <p>{home.sneakPeek.body}</p>
          <p className="notice">{nonCertificationNotice}</p>
          <div className="cta-row">
            <MailtoCta href={mailtos.cuUpdates} label={home.sneakPeek.ctaLabel} />
          </div>
        </div>
      </section>

      <section className="section section-divider">
        <div className="container">
          <div className="narrow">
            <p className="kicker">{home.deeperDive.kicker}</p>
            <h2>{home.deeperDive.heading}</h2>
            <p>{home.deeperDive.intro}</p>
            <p>{home.deeperDive.orderNote}</p>
          </div>

          <div className="grid">
            {home.deeperDive.layers.map((layer) => (
              <article key={layer.name} className="card">
                <h3>{layer.name}</h3>
                <p>{layer.gloss}</p>
              </article>
            ))}
          </div>

          <ol className="order-strip" aria-label={home.deeperDive.heading}>
            {industries.map((sector) => (
              <li key={sector.slug}>
                <Link href={`${localizePath("/industries", locale)}#${sector.slug}`}>
                  <span className="order-num">{sector.rank}.</span>{" "}
                  {sector.shortName}
                </Link>
              </li>
            ))}
          </ol>

          <div className="cta-row">
            <Link className="action" href={localizePath("/breakdown", locale)}>
              {home.deeperDive.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      <section className="strip" aria-labelledby="commons-strip-heading">
        <div className="container strip-inner">
          <div className="strip-copy">
            <p className="kicker">{home.commonsStrip.kicker}</p>
            <h2 id="commons-strip-heading">{home.commonsStrip.heading}</h2>
            <p className="strip-text">{home.commonsStrip.paragraph}</p>
          </div>
          <div className="strip-cta">
            <a
              className="action"
              href={COMMONS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {home.commonsStrip.ctaLabel} ↗
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <p className="kicker">{home.contribute.kicker}</p>
          <h2>{home.contribute.heading}</h2>
          <p>{home.contribute.body}</p>
          <div className="cta-row">
            <MailtoCta
              href={mailtos.contributeInvite}
              label={home.contribute.ctaInviteLabel}
            />
            <Link
              className="action action-secondary"
              href={`${localizePath("/project", locale)}#contribute`}
            >
              {home.contribute.ctaProjectLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}