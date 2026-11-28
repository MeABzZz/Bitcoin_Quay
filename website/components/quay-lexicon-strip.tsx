import type { Locale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n";

type QuayLexiconStripProps = {
  locale: Locale;
};

export function QuayLexiconStrip({ locale }: QuayLexiconStripProps) {
  const { lexicon } = getDictionary(locale);

  return (
    <section
      className="lexicon-strip"
      aria-labelledby="quay-lexicon-heading"
    >
      <div className="container">
        <h2 id="quay-lexicon-heading" className="sr-only">
          {lexicon.sectionAriaLabel}
        </h2>
        <div className="lexicon-layout">
          <div className="lexicon-left">
            <p className="lexicon-kicker">{lexicon.kicker}</p>
            <dfn className="lexicon-headword">{lexicon.headword}</dfn>
            <svg
              className="lexicon-pier-svg"
              viewBox="0 0 320 28"
              aria-hidden="true"
            >
              <line
                x1="8"
                y1="10"
                x2="312"
                y2="10"
                stroke="#ffa500"
                strokeWidth="3"
              />
              <rect x="38" y="4" width="12" height="14" fill="#ffa500" />
              <path
                d="M 54 10 Q 120 2 200 10"
                fill="none"
                stroke="#ff1a75"
                strokeWidth="2"
              />
              <line x1="252" y1="14" x2="252" y2="22" stroke="#0088cc" />
              <line x1="272" y1="16" x2="272" y2="24" stroke="#0088cc" />
              <line x1="292" y1="18" x2="292" y2="26" stroke="#0088cc" />
            </svg>
            <span className="lexicon-pronunciation">
              <span className="lexicon-ipa" lang="en">
                /kiː/
              </span>
              <span className="lexicon-cue">{lexicon.pronunciationCue}</span>
            </span>
          </div>
          <div className="lexicon-right">
            <p className="lexicon-pos">
              <span className="lexicon-pos-badge">{lexicon.partOfSpeech}</span>
              <span>{lexicon.originNote}</span>
            </p>
            <ol className="lexicon-senses">
              <li>
                <span className="lexicon-sense-tag lexicon-sense-maritime">
                  {lexicon.senseMaritimeTag}
                </span>
                <p>{lexicon.senseMaritime}</p>
              </li>
              <li>
                <span className="lexicon-sense-tag lexicon-sense-quay">
                  {lexicon.senseInstitutionalTag}
                </span>
                <p>{lexicon.senseInstitutional}</p>
              </li>
            </ol>
            <p className="lexicon-caption">{lexicon.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}