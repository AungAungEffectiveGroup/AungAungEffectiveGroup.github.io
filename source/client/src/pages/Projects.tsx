import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { PageMeta, PageHeading, ProjectCTA } from "@/components/site/Layout";
import Modal from "@/components/site/Modal";
import { caseStudies } from "@/data/caseStudies";
const categories = [
  "All Projects",
  "Commercial",
  "Infrastructure",
  "Industrial",
  "Residential",
  "Oil & Gas",
];

export default function Projects() {
  const [filter, setFilter] = useState("All Projects");
  const [selected, setSelected] = useState<(typeof caseStudies)[number] | null>(
    null
  );
  const filtered = caseStudies.filter(
    project => filter === "All Projects" || project.category === filter
  );
  return (
    <>
      <PageMeta
        title="Project Showcase — Effective Engineering Group"
        description="Explore illustrative references for Structural Engineering, Civil & Infrastructure, MEP Engineering, Project Consultancy, and Oil & Gas work."
      />
      <PageHeading
        eyebrow="THE PROJECT SHOWCASE"
        title="Ideas take shape."
        accent="Purpose becomes place."
        description="Illustrative references across commercial, infrastructure, industrial, residential, and Oil & Gas work. Project records are being curated."
      />
      <section className="shell projects-section">
        <div className="filter-bar">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter projects"
          >
            {categories.map(category => (
              <button
                key={category}
                className={filter === category ? "selected" : ""}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="filter-count" aria-live="polite">
            {String(filtered.length).padStart(2, "0")} SHOWCASES
          </span>
        </div>
        <div className="projects-grid">
          {filtered.map(project => (
            <button
              onClick={() => setSelected(project)}
              key={project.id}
              className="project-card"
            >
              <div className="project-image">
                <img
                  src={project.coverImage}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="project-category">{project.category}</span>
                <span className="project-open">
                  <ArrowUpRight size={23} />
                </span>
              </div>
              <div className="project-card-caption">
                <h3>{project.title}</h3>
                <ArrowUpRight size={18} />
              </div>
              <p className="project-description">{project.summary}</p>
            </button>
          ))}
        </div>
        <div className="editorial-note">
          <span className="small-cross">+</span>
          <p>
            Selected engineering and BIM project documentation is currently being curated. For detailed references or relevant experience in your sector, please reach out directly.
          </p>
        </div>
      </section>
      <ProjectCTA />
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? "Project details"}
        description={selected?.summary ?? "Illustrative project reference"}
      >
        {selected && (
          <>
            <img
              className="dialog-project-image"
              src={selected.coverImage}
              alt={selected.imageAlt}
              decoding="async"
            />
            <span className="overline">
              {selected.category.toUpperCase()} / {selected.status === "illustrative-draft" ? "ILLUSTRATIVE REFERENCE" : "CASE STUDY"}
            </span>
            <h3>Challenge</h3>
            <p>{selected.challenge}</p>
            <h3>Approach</h3>
            <p>{selected.solution}</p>
            <h3>Potential scope</h3>
            <ul className="dialog-scope">
              {selected.deliverables.map(item => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="showcase-note">
              {selected.outcome}
            </p>
            <Link
              href={`/contact?service=${encodeURIComponent(selected.category + " project")}`}
              onClick={() => setSelected(null)}
              className="button button-copper"
            >
              Discuss a similar project <ArrowRight size={17} />
            </Link>
          </>
        )}
      </Modal>
    </>
  );
}
