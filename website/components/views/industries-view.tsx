import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { MailtoCta } from "@/components/mailto-cta";
import { buildLocalizedMailtos } from "@/lib/copy";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/locales";
import { localizePath } from "@/lib/i18n/paths";
import { industriesJsonLd } from "@/lib/json-ld";

type IndustriesViewProps = {
  locale: Locale;
};

export function IndustriesView({ locale }: IndustriesViewProps) {
  const dict = getDictionary(locale);
  const {
    industriesPage,
    industries,
    difficultyLabels,
    faqs,
    faqSection,
    nonCertificationNotice,
    breadcrumbs,
  } = dict;
  const mailtos = buildLocalizedMailtos(dict, locale);

  return (
    <div className="container page-body">
      <JsonLd data={industriesJsonLd(locale)} />

      <Breadcrumbs
        ariaLabel={breadcrumbs.ariaLabel}
        items={[
          {
            label: breadcrumbs.home,
            href: localizePath("/", locale),
          },
          { label: industriesPage.breadcrumbCurrent },
        ]}
      />

      <header className="page-head">
        <p className="kicker">{industriesPage.kicker}</p>
        <h1>{industriesPage.title}</h1>
        <p className="lede">{industriesPage.lede}</p>
        <p className="notice">{nonCertificationNotice}</p>
      </header>

      <section className="page-section">
        <h2>{industriesPage.sectorsHeading}</h2>
        <p className="section-intro">{industriesPage.sectorsIntro}</p>

        <div className="sector-list">
          {industries.map((sector) => (
            <article
              key={sector.slug}
              id={sector.slug}
              className={
                sector.rank === 1
                  ? "sector-card sector-card-first"
                  : "sector-card"
              }
            >
              <div className="sector-card-head">
                <div>
                  <span className="sector-rank">
                    #{String(sector.rank).padStart(2, "0")} · {sector.readiness}
                  </span>
                  <h3>{sector.name}</h3>
                </div>
                <span className="pill">
                  {difficultyLabels[sector.difficulty]}{" "}
                  {industriesPage.difficultySuffix}
                </span>
              </div>

              <p className="sector-why">{sector.whyBehindTheWall}</p>

              <div className="sector-cols">
                <div>
                  <h4>{industriesPage.sampleControlsHeading}</h4>
                  <ul className="list">
                    {sector.controlThemes.map((theme) => (
                      <li key={theme}>{theme}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>{industriesPage.crosswalkHeading}</h4>
                  <ul className="list">
                    {sector.targetFrameworks.map((fw) => (
                      <li key={fw}>{fw}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FaqSection
        kicker={faqSection.kicker}
        heading={industriesPage.faqHeading}
        intro={industriesPage.faqIntro}
        items={faqs.industries}
      />

      <section className="page-section callout-box">
        <h2>{industriesPage.calloutTitle}</h2>
        <p>{industriesPage.calloutBody}</p>
        <div className="cta-row">
          <MailtoCta
            href={mailtos.cuUpdates}
            label={industriesPage.calloutCuCta}
          />
          <Link
            className="action action-secondary"
            href={localizePath("/breakdown", locale)}
          >
            {industriesPage.calloutBreakdownCta}
          </Link>
        </div>
      </section>
    </div>
  );
}