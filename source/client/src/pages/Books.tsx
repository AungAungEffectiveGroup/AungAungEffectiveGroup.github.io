import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  BookOpen,
  Check,
} from "lucide-react";
import { PageMeta, PageHeading, ProjectCTA } from "@/components/site/Layout";
import Modal from "@/components/site/Modal";
import { books } from "@/data/content";

export default function Books() {
  const [selected, setSelected] = useState<(typeof books)[number] | null>(null);
  return (
    <>
      <PageMeta
        title="Books & Resources — Effective Engineering Group"
        description="Explore free sample engineering resources: project briefing, structural design foundations, and coordination of building systems."
      />
      <PageHeading
        eyebrow="THE KNOWLEDGE LIBRARY"
        title="Knowledge, shared."
        accent="Better thinking, built in."
        description="Ideas worth keeping close. A collection of practical starting points for the curious, the considered, and the next generation of engineers."
      />
      <section className="shell books-section">
        <div className="library-label">
          <BookOpen size={19} />
          <span>ENGINEERING NOTES / ORIGINAL SAMPLE RESOURCES</span>
          <span className="library-free">FREE TO EXPLORE</span>
        </div>
        <div className="books-grid">
          {books.map((book, index) => (
            <article className="book-card" key={book.id}>
              <button
                className={`book-cover cover-${index}`}
                onClick={() => setSelected(book)}
                aria-label={`Preview ${book.title}`}
              >
                <span className="book-series">THE ENGINEERING NOTES</span>
                <span className="book-cover-title">{book.title}</span>
                <div className="book-cover-art" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <span className="book-cover-bottom">
                  EFFECTIVE ENGINEERING GROUP<span>VOL. 0{index + 1}</span>
                </span>
              </button>
              <div className="book-meta">
                <span>{book.category}</span>
                <span>{book.pages}</span>
              </div>
              <h2>{book.title}</h2>
              <p>{book.description}</p>
              <div className="book-actions">
                <button className="text-link" onClick={() => setSelected(book)}>
                  Explore resource <ArrowUpRight size={17} />
                </button>
                <a
                  className="download-icon"
                  href={book.file}
                  download
                  aria-label={`Download ${book.title}`}
                >
                  <Download size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="editorial-note">
          <span className="small-cross">+</span>
          <p>
            These original sample guides are free Markdown downloads. They offer
            general information, not professional design advice. Published
            company books can be added to this library.
          </p>
        </div>
      </section>
      <section className="knowledge-banner shell">
        <div className="eyebrow">
          <span />
          GOOD QUESTIONS BUILD BETTER PROJECTS
        </div>
        <h2>
          Learning is part
          <br />
          of the <em>process.</em>
        </h2>
        <p>
          Start with a clearer brief. Understand the fundamentals. Ask how every
          system connects. The right questions make a meaningful difference.
        </p>
        <a href={books[0]?.file} download className="button button-outline">
          Download the project checklist <ArrowRight size={17} />
        </a>
      </section>
      <ProjectCTA />
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? "Engineering resource"}
        description={selected?.subtitle ?? "Original sample resource"}
      >
        {selected && (
          <>
            <span className="resource-pill">
              FREE SAMPLE RESOURCE · {selected.pages.toUpperCase()}
            </span>
            <p>{selected.description}</p>
            <h3>Inside this resource</h3>
            <ul className="dialog-scope">
              {selected.chapters.map(chapter => (
                <li key={chapter}>
                  <Check size={16} />
                  {chapter}
                </li>
              ))}
            </ul>
            <p className="showcase-note">
              Original general information. Not a substitute for qualified
              engineering design. Download as Markdown to read in any text
              editor.
            </p>
            <a href={selected.file} download className="button button-copper">
              Download resource <Download size={17} />
            </a>
          </>
        )}
      </Modal>
    </>
  );
}
