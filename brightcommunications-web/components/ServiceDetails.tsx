import Link from "next/link";

import type { ServiceDetails as ServiceDetailsContent } from "@/lib/service-details";

export function ServiceDetailSections({ sections }: Pick<ServiceDetailsContent, "sections">) {
  return sections.map((section, index) => (
    <section
      className={`service-detail-section service-detail-section--${section.layout}`}
      aria-labelledby={`service-detail-heading-${index}`}
      key={section.eyebrow}
    >
      <div className="container service-detail-section__inner">
        <header className="service-detail-section__heading">
          <p className="section-eyebrow">{section.eyebrow}</p>
          <h2 className="heading-display heading-lg" id={`service-detail-heading-${index}`}>
            {section.title}
          </h2>
        </header>
        {section.paragraphs.length > 0 ? (
          <div className="service-detail-section__intro">
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        ) : null}

        {section.layout === "steps" ? (
          <ol className="service-detail-steps" role="list">
            {section.items?.map((item, step) => (
              <li key={item.title}>
                <span className="service-detail-steps__number" aria-hidden="true">
                  {String(step + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : section.items?.length ? (
          <div className="service-detail-cards">
            {section.items.map((item) => (
              <article className="service-detail-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        ) : null}

        {section.bullets?.length ? (
          <ul className="service-detail-benefits">
            {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        ) : null}
        {section.outro ? <p className="service-detail-section__outro">{section.outro}</p> : null}
      </div>
    </section>
  ));
}

export function ServiceClosingCta({ closing }: Pick<ServiceDetailsContent, "closing">) {
  return (
    <section className="service-detail-closing" aria-labelledby="service-detail-closing-title">
      <div className="container">
        <h2 className="heading-display heading-lg" id="service-detail-closing-title">{closing.title}</h2>
        <div className="service-detail-closing__copy">
          {closing.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <Link className="btn-outline service-detail-cta" href="/contact">{closing.ctaLabel}</Link>
        {closing.afterCta ? <p className="service-detail-closing__copy">{closing.afterCta}</p> : null}
      </div>
    </section>
  );
}
