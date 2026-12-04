import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { PageMeta, PageHeading, ProjectCTA } from "@/components/site/Layout";
import Modal from "@/components/site/Modal";
import { projects } from "@/data/content";
const categories = [
  "All Projects",
  "Commercial",
  "Infrastructure",
  "Industrial",
  "Residential",
];

export default function Projects() {
  const [filter, setFilter] = useState("All Projects");
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(
    null
  );
  const filtered = projects.filter(
    project => filter === "All Projects" || project.category === filter
  );
  return (
    <>
      <PageMeta
        title="Project Showcase — Effective Engineering Group"
        description="Explore architectural references for commercial, infrastructure, industrial and residential engineering. Discover what integrated design can make possible."
      />
      <PageHeading
        eyebrow="THE PROJECT SHOWCASE"
        title="Ideas take shape."
        accent="Purpose becomes place."
        description="An exploration of engineering across scales and sectors. Spaces, structures, and systems designed to work as one."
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
                  src={project.image}
                  alt={`${project.title} — illustrative architectural photograph`}
                  loading="lazy"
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
              <p className="project-description">{project.description}</p>
            </button>
          ))}
        </div>
        <div className="editorial-note">
          <span className="small-cross">+</span>
          <p>
            <strong>A space for your next success story.</strong> This is an
            illustrative showcase, not a record of delivered company projects.
            Verified project details and photography can be added as they become
            available.
          </p>
        </div>
      </section>
      <ProjectCTA />
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? "Project details"}
        description={selected?.description ?? "Illustrative project showcase"}
      >
        {selected && (
          <>
            <img
              className="dialog-project-image"
              src={selected.image}
              alt={selected.title}
            />
            <span className="overline">
              {selected.category.toUpperCase()} / ILLUSTRATIVE SHOWCASE
            </span>
            <h3>The engineering perspective</h3>
            <p>{selected.approach}</p>
            <h3>Potential scope</h3>
            <ul className="dialog-scope">
              {selected.scope.map(item => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="showcase-note">
              Architectural reference only. This example is not a completed
              Effective Engineering Group project.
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
