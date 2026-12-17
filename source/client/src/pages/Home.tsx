import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Layers3,
  Building2,
  Cable,
  Compass,
  Plus,
} from "lucide-react";
import { PageMeta, ProjectCTA } from "@/components/site/Layout";
import { services, projects, ebookCatalog } from "@/data/content";
const icons = [Layers3, Building2, Cable, Compass];
const homeEbooks = ebookCatalog.filter(book => book.number.includes("."));

export default function Home() {
  const [activeEbookIndex, setActiveEbookIndex] = useState(0);
  const activeEbook = homeEbooks[activeEbookIndex];

  const showPreviousEbook = () => {
    setActiveEbookIndex(index => (index - 1 + homeEbooks.length) % homeEbooks.length);
  };

  const showNextEbook = () => {
    setActiveEbookIndex(index => (index + 1) % homeEbooks.length);
  };

  return (
    <>
      <PageMeta
        title="Effective Engineering Group — Engineering, CAD & eBooks"
        description="Effective Engineering Group provides engineering services and practical eBooks written by Aung Myat Kyaw, including AutoCAD Power User Guide, Revit MEP and 100 BIM Problems volumes."
      />
      <section className="hero">
        <div className="hero-image">
          <img
            src="/images/hero.jpg"
            alt="A contemporary glass building reflecting the warm light of dusk"
            fetchPriority="high"
          />
        </div>
        <div className="hero-grid" aria-hidden="true" />
        <div className="shell hero-inner">
          <div className="hero-content">
            <div className="eyebrow">
              <span />
              ENGINEERING EXCELLENCE SINCE 2012
            </div>
            <h1>
              Engineering
              <br />
              what’s <em>next.</em>
            </h1>
            <p>
              Turning complex challenges into lasting solutions.
              <br className="desktop-break" /> Precision in every detail.
              Purpose in every project.
            </p>
            <div className="hero-buttons">
              <Link href="/services" className="button button-copper">
                Explore Our Services <ArrowUpRight size={18} />
              </Link>
              <Link href="/projects" className="button button-plain">
                View Projects <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="hero-side-label">VISION MEETS PRECISION</div>
          <div className="hero-bottom">
            <a href="#expertise" className="scroll-cue">
              <span className="scroll-circle">
                <ArrowDown size={15} />
              </span>
              SCROLL TO EXPLORE
            </a>
            <span className="hero-image-caption">
              <span className="small-cross">+</span> THE BUILT ENVIRONMENT,
              REIMAGINED
            </span>
          </div>
        </div>
        <div className="hero-coordinate" aria-hidden="true">
          EEG — 01 / ENGINEERED FOR TOMORROW
        </div>
      </section>
      <section className="principles-strip">
        <div className="shell principles-inner">
          <div>
            <strong>
              2012<span>↗</span>
            </strong>
            <p>A foundation of excellence</p>
          </div>
          <div>
            <strong>
              04<span>↗</span>
            </strong>
            <p>Connected engineering disciplines</p>
          </div>
          <div>
            <strong>
              One<span>↗</span>
            </strong>
            <p>Integrated approach, from vision to reality</p>
          </div>
          <div className="strip-message">
            <span className="small-cross">+</span>
            <p>
              Built on precision.
              <br />
              <b>Driven by possibility.</b>
            </p>
          </div>
        </div>
      </section>
      <section className="section shell" id="expertise">
        <div className="section-top">
          <div>
            <div className="eyebrow">
              <span />
              OUR EXPERTISE
            </div>
            <h2>
              Complex challenges.
              <br />
              <em>Clear solutions.</em>
            </h2>
          </div>
          <div className="section-top-right">
            <p>
              Engineering disciplines that work together.
              <br />
              Considered solutions at every scale.
            </p>
            <Link href="/services" className="text-link">
              Discover our capabilities <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="service-cards">
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <Link key={service.id} href="/services" className="service-card">
                <div className="service-card-top">
                  <Icon size={29} strokeWidth={1.2} />
                  <span>0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <div className="service-card-bottom">
                  <span>EXPLORE DISCIPLINE</span>
                  <ArrowUpRight size={21} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="home-ebooks-section section" aria-labelledby="home-ebooks-title">
        <div className="shell">
          <div className="section-top">
            <div>
              <div className="eyebrow">
                <BookOpen size={18} />
                eBOOKS WRITTEN BY AUNG MYAT KYAW
              </div>
              <h2 id="home-ebooks-title">
                Practical knowledge.
                <br />
                <em>Shared clearly.</em>
              </h2>
            </div>
            <div className="section-top-right">
              <p>
                Explore practical CAD, BIM and design-technology books written by Aung Myat Kyaw, including free and paid volume sets.
              </p>
              <Link href="/books" className="text-link">
                View the complete catalogue <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <div className="home-ebooks-carousel" aria-label="Browse eBooks written by Aung Myat Kyaw">
            <button
              type="button"
              className="home-ebooks-arrow"
              onClick={showPreviousEbook}
              aria-label="Previous eBook"
            >
              <ChevronLeft size={22} />
            </button>
            <Link
              href="/books"
              className="home-ebook-card"
              key={activeEbook.number}
              aria-live="polite"
              aria-label={`${activeEbook.title} — ${activeEbook.status === "free" ? "free PDF" : activeEbook.price ?? "coming soon"}`}
            >
              {activeEbook.cover ? (
                <div className="home-ebook-cover">
                  <img src={activeEbook.cover} alt={`${activeEbook.title} cover`} loading="lazy" />
                </div>
              ) : (
                <div className="home-ebook-cover home-ebook-cover-placeholder">
                  <strong>{activeEbook.number}</strong>
                  <span>COMING SOON</span>
                </div>
              )}
              <div className="home-ebook-copy">
                <div className="home-ebook-meta">
                  <span>BOOK {activeEbook.number}</span>
                  <span>{activeEbook.status === "free" ? "FREE PDF" : activeEbook.price ?? "PAID VERSION"}</span>
                </div>
                <h3>{activeEbook.title}</h3>
                <span className="text-link">Explore book <ArrowUpRight size={16} /></span>
              </div>
            </Link>
            <button
              type="button"
              className="home-ebooks-arrow"
              onClick={showNextEbook}
              aria-label="Next eBook"
            >
              <ChevronRight size={22} />
            </button>
            <div className="home-ebooks-counter" aria-hidden="true">
              <span>{String(activeEbookIndex + 1).padStart(2, "0")}</span>
              <i />
              <span>{String(homeEbooks.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="work-section section">
        <div className="shell">
          <div className="section-top">
            <div>
              <div className="eyebrow">
                <span />
                PROJECT POSSIBILITIES
              </div>
              <h2>
                Purpose, made <em>tangible.</em>
              </h2>
            </div>
            <Link href="/projects" className="text-link">
              Explore the showcase <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="home-projects">
            {projects.slice(0, 2).map((project, index) => (
              <Link href="/projects" key={project.id} className="project-card">
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.title + " — architectural reference"}
                    loading="lazy"
                  />
                  <span className="project-category">{project.category}</span>
                  <span className="project-open">
                    <ArrowUpRight size={23} />
                  </span>
                  <span className="project-image-index">0{index + 1}</span>
                </div>
                <div className="project-card-caption">
                  <h3>{project.title}</h3>
                  <span>ILLUSTRATIVE SHOWCASE</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="showcase-note">
            Architectural references showing the possibilities of integrated
            engineering. Company case studies can be added here.
          </p>
        </div>
      </section>
      <section className="about-section section shell">
        <div className="about-graphic" aria-hidden="true">
          <span className="about-small-label">EFFECTIVE ENGINEERING GROUP</span>
          <div className="line-structure">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="about-established">
            EST.<strong>2012</strong>
          </span>
          <Plus className="about-plus" size={23} strokeWidth={1} />
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span />
            THE EFFECTIVE APPROACH
          </div>
          <h2>
            More than engineering.
            <br />
            <em>A shared vision.</em>
          </h2>
          <p>
            Great engineering begins with understanding what matters. The people
            who use a space. The environment around it. The ambition behind it.
          </p>
          <p>
            Effective Engineering Group brings a considered, connected approach
            to the built environment — balancing technical precision with the
            bigger picture.
          </p>
          <Link href="/contact" className="text-link">
            Let’s shape what comes next <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
