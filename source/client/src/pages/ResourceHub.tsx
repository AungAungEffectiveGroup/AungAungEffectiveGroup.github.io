import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { PageMeta, PageHeading, ProjectCTA } from "@/components/site/Layout";
import type { ResourcePageContent } from "@/data/resourcePages";

export default function ResourceHub({ page }: { page: ResourcePageContent }) {
  return (
    <>
      <PageMeta title={page.metaTitle} description={page.metaDescription} />
      <PageHeading
        eyebrow={page.eyebrow}
        title={page.title}
        accent={page.accent}
        description={page.description}
      />
      <section className="shell resource-hub-section">
        <div className="resource-hub-intro">
          <div className="eyebrow">
            <span />RESOURCE NOTE
          </div>
          <p>{page.intro}</p>
        </div>
        <div className={`resource-card-grid resource-card-grid-${page.cards.length}`}>
          {page.cards.map(card => (
            <article className="resource-card" key={card.title}>
              <div className="resource-card-image">
                <img src={card.image} alt={card.imageAlt} loading="lazy" decoding="async" />
                <span className="resource-card-status">{card.status}</span>
              </div>
              <div className="resource-card-body">
                <span className="overline">{card.category}</span>
                <h2>{card.title}</h2>
                <p>{card.description}</p>
                <ul className="resource-card-details">
                  {card.details.map(detail => (
                    <li key={detail}>
                      <Check size={15} />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="resource-card-footer">
                  {card.href ? (
                    <Link className="text-link" href={card.href}>
                      {card.actionLabel ?? "Explore resource"} <ArrowUpRight size={17} />
                    </Link>
                  ) : (
                    <span className="resource-card-placeholder">
                      Details will be added soon <ExternalLink size={15} />
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="editorial-note resource-hub-note">
          <span className="small-cross">+</span>
          <p>
            These pages are resource directories and learning references. Always review the original source, license, access terms and software version before using any external file or course.
          </p>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
