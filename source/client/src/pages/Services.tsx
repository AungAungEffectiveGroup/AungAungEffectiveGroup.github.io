import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Plus, Minus, Check } from "lucide-react";
import { PageMeta, PageHeading, ProjectCTA } from "@/components/site/Layout";
import { services, process } from "@/data/content";

export default function Services() {
  const [active, setActive] = useState<string | null>(services[0]?.id ?? null);
  return (
    <>
      <PageMeta
        title="Engineering Services — Effective Engineering Group"
        description="Explore Structural Engineering, Civil & Infrastructure, MEP Engineering, Project Consultancy, and Oil & Gas engineering support."
      />
      <PageHeading
        eyebrow="OUR CAPABILITIES"
        title="Expertise, connected."
        accent="Possibilities, expanded."
        description="Structural, civil, MEP, project consultancy, and Oil & Gas services that connect technical decisions from brief to delivery."
      />
      <section className="shell service-list">
        {services.map((service, index) => (
          <article
            className={`service-row ${active === service.id ? "expanded" : ""}`}
            key={service.id}
          >
            <button
              className="service-row-header"
              aria-expanded={active === service.id}
              aria-controls={`service-${service.id}`}
              onClick={() =>
                setActive(active === service.id ? null : service.id)
              }
            >
              <span className="row-number">0{index + 1}</span>
              <h2>{service.title}</h2>
              <span className="service-row-summary">{service.short}</span>
              <span className="expand-circle">
                {active === service.id ? (
                  <Minus size={21} />
                ) : (
                  <Plus size={21} />
                )}
              </span>
            </button>
            {active === service.id && (
              <div className="service-row-body" id={`service-${service.id}`}>
                <div>
                  <p>{service.description}</p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="text-link"
                  >
                    Discuss your requirements <ArrowUpRight size={17} />
                  </Link>
                </div>
                <div className="deliverables">
                  <span className="overline">AREAS OF FOCUS</span>
                  {service.deliverables.map(item => (
                    <span key={item}>
                      <Check size={15} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}
        <p className="showcase-note">
          Proposed capability overview. Service details and project-specific
          scope are confirmed during consultation.
        </p>
      </section>
      <section className="section process-section">
        <div className="shell">
          <div className="section-top">
            <div>
              <div className="eyebrow">
                <span />FROM BRIEF TO DELIVERY
              </div>
              <h2>
                From the first question.
                <br />
                <em>To the final detail.</em>
              </h2>
            </div>
            <p>
              Good outcomes start with a defined process.
              <br />
              Decisions stay visible at every step.
            </p>
          </div>
          <div className="process-grid">
            {process.map((step, i) => (
              <div className="process-step" key={step.number}>
                <div className="process-number">
                  <span>0{i + 1}</span>
                  <div />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
