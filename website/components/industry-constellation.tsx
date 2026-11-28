import type { Locale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n";

type IndustryConstellationProps = {
  locale: Locale;
};

export function IndustryConstellation({ locale }: IndustryConstellationProps) {
  const dict = getDictionary(locale);
  const { constellation, industries, difficultyLabels } = dict;

  return (
    <figure className="constellation" aria-label={constellation.ariaLabel}>
      <div className="constellation-header">
        <span className="constellation-tag">{constellation.tag}</span>
        <span className="constellation-meta">{constellation.meta}</span>
      </div>
      <div className="constellation-hub" aria-hidden="true">
        <span className="constellation-core">{constellation.core}</span>
      </div>
      <ol className="constellation-grid">
        {industries.map((sector) => (
          <li
            key={sector.slug}
            className={
              sector.rank === 1
                ? "constellation-node constellation-node-first"
                : "constellation-node"
            }
          >
            <span className="constellation-rank">
              {String(sector.rank).padStart(2, "0")}
            </span>
            <span className="constellation-name">{sector.shortName}</span>
            <span className="constellation-tier">
              {sector.rank === 1
                ? constellation.firstTierLabel
                : difficultyLabels[sector.difficulty]}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}