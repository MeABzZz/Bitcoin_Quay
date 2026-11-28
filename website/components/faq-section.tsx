import type { FaqItem } from "@/lib/i18n/types";

type FaqSectionProps = {
  id?: string;
  kicker: string;
  heading: string;
  intro: string;
  items: readonly FaqItem[];
};

export function FaqSection({
  id = "faq",
  kicker,
  heading,
  intro,
  items,
}: FaqSectionProps) {
  return (
    <section id={id} className="page-section" aria-labelledby={`${id}-heading`}>
      <p className="kicker">{kicker}</p>
      <h2 id={`${id}-heading`}>{heading}</h2>
      <p className="section-intro">{intro}</p>
      <dl className="faq-list">
        {items.map((item) => (
          <div key={item.question} className="faq-item">
            <dt>{item.question}</dt>
            <dd>{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}