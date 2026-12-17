import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  BookOpen,
  Check,
  FileText,
} from "lucide-react";
import { PageMeta, PageHeading, ProjectCTA } from "@/components/site/Layout";
import Modal from "@/components/site/Modal";
import { books, ebookCatalog, powerUserVolumes } from "@/data/content";

function FoldableToc({
  label,
  chapters,
  panelClassName,
  heading,
  numbered = false,
}: {
  label: string;
  chapters?: string[];
  panelClassName: string;
  heading?: string;
  numbered?: boolean;
}) {
  const chapterList = chapters ?? [];
  const list = () => (
    <ol className="ebook-toc-list">
      {chapterList.map((chapter, index) => (
        <li key={chapter}>
          {numbered && <span>{String(index + 1).padStart(2, "0")}</span>}
          {chapter}
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <article className={`${panelClassName} book-toc-desktop`}>
        <details className="book-toc-foldable">
          <summary><span className="ebook-panel-label">{label}</span><span>View chapters</span></summary>
          {heading && <h3>{heading}</h3>}
          {list()}
        </details>
      </article>
      <article className={`${panelClassName} book-toc-mobile`}>
        <details className="book-toc-foldable">
          <summary><span className="ebook-panel-label">{label}</span><span>View chapters</span></summary>
          {heading && <h3>{heading}</h3>}
          {list()}
        </details>
      </article>
    </>
  );
}

export default function Books() {
  const [selected, setSelected] = useState<(typeof books)[number] | null>(null);
  const featuredBook = ebookCatalog[0];
  const paidBook = ebookCatalog[1];
  const powerUserBook = ebookCatalog[2];
  const revitPowerUserBook = ebookCatalog.find(book => book.number === "04")!;

  return (
    <>
      <PageMeta
        title="Books & Resources — Effective Engineering Group"
        description="Explore the Effective Engineering Group eBook catalogue, including the free AutoCAD Express Tools User Reference Guide."
      />
      <PageHeading
        eyebrow="THE KNOWLEDGE LIBRARY"
        title="Knowledge, shared."
        accent="Better thinking, built in."
        description="Practical guides for CAD, BIM, design technology and the people who use them every day."
      />

      <section className="shell catalogue-section catalogue-section-top" id="catalogue">
        <div className="library-label">
          <BookOpen size={19} />
          <span>COMPLETE EBOOK CATALOGUE</span>
          <span className="library-free">{ebookCatalog.length} TITLES</span>
        </div>
        <div className="catalogue-list">
          {ebookCatalog.map(book => {
            const target =
              book.number === "01"
                ? "#book-01"
                : book.number === "02"
                  ? "#book-02"
                  : book.number === "03.1"
                    ? "#book-03"
                    : book.number.startsWith("03.")
                      ? "#book-03-volumes"
                      : book.number === "04"
                        ? "#book-04"
                        : "/contact";
            return (
              <article className={`catalogue-row ${book.status === "free" ? "catalogue-row-featured" : ""}`} key={book.number}>
                <span className="catalogue-number">{book.number}</span>
                <h2><a href={target}>{book.title}</a></h2>
                <span className={`catalogue-status ${book.status}`}>
                  {book.status === "free"
                    ? "FREE NOW"
                    : book.status === "paid"
                      ? book.price ?? "PAID"
                      : "COMING SOON"}
                </span>
                {book.file && (
                  <a href={book.file} download className="catalogue-download" aria-label={`Download ${book.title}`}>
                    <Download size={17} />
                  </a>
                )}
                {book.status === "paid" && (
                  <a href="/payment" className="catalogue-buy">
                    Buy <ArrowUpRight size={15} />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="shell ebook-feature" id="book-01">
        <div className="ebook-feature-copy">
          <div className="library-label">
            <BookOpen size={19} />
            <span>FEATURED EBOOK / FREE VERSION</span>
          </div>
          <span className="ebook-kicker">EFFECTIVE ENGINEERING GROUP · 01</span>
          <h2>{featuredBook.title}</h2>
          <p className="ebook-lede">
            {featuredBook.description}
          </p>
          <p className="ebook-about">
            This guide is organised around the What, Why and How of Express Tools. It is designed as a practical reference for AutoCAD users who want to understand and apply ready-made tools without treating the book as a programming or API manual.
          </p>
          <div className="ebook-actions">
            <a href={featuredBook.file} download className="button button-copper">
              Download free eBook <Download size={17} />
            </a>
            <a href={featuredBook.sampleFile} target="_blank" rel="noreferrer" className="button button-outline">
              Read sample chapter <ArrowUpRight size={17} />
            </a>
          </div>
          <p className="ebook-note">
            Free educational version. Redistribution and resale are not permitted.
          </p>
        </div>
        <div className="ebook-cover-wrap">
          <img
            src={featuredBook.cover}
            alt={`${featuredBook.title} cover`}
            className="ebook-cover-image"
          />
        </div>
      </section>

      <section className="shell ebook-details-grid">
        <article className="ebook-detail-panel">
          <span className="ebook-panel-label">ABOUT THIS BOOK</span>
          <h3>Reference first. Practice next.</h3>
          <p>
            Written by Aung Myat Kyaw and published by Effective Engineering Group, this free version brings together AutoCAD Express Tools in a category-based reference format. Each command is presented to help readers understand what it does, why it is useful and how it can fit into a practical CAD workflow.
          </p>
          <p>
            The book is intended for educational use and is not a substitute for official Autodesk documentation, professional advice or project-specific standards.
          </p>
        </article>
        <FoldableToc
          label="TABLE OF CONTENTS"
          heading="Inside the guide"
          chapters={featuredBook.chapters}
          panelClassName="ebook-detail-panel"
          numbered
        />
      </section>

      <section className="shell paid-book-detail" id="book-02">
        <div className="paid-book-cover-wrap">
          <img src={paidBook.cover} alt={`${paidBook.title} cover`} />
        </div>
        <div className="paid-book-copy">
          <div className="library-label">
            <BookOpen size={19} />
            <span>BOOK 02 / PAID EDITION</span>
            <span className="library-free">{paidBook.price}</span>
          </div>
          <h2>{paidBook.title}</h2>
          <p className="ebook-lede">{paidBook.description}</p>
          <div className="paid-book-actions">
            <a href="/payment" className="button button-copper">
              Contact to get this book <ArrowUpRight size={17} />
            </a>
            <a href={paidBook.sampleFile} target="_blank" rel="noreferrer" className="button button-outline">
              Read sample chapters <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <article className="paid-book-panel">
          <span className="ebook-panel-label">ABOUT THIS BOOK</span>
          <p>{paidBook.about}</p>
        </article>
        <FoldableToc
          label="TABLE OF CONTENTS"
          chapters={paidBook.chapters}
          panelClassName="paid-book-panel"
        />
      </section>

      <section className="shell paid-book-detail power-user-book-detail" id="book-03">
        <div className="paid-book-cover-wrap">
          <img src={powerUserBook.cover} alt={`${powerUserBook.title} cover`} />
        </div>
        <div className="paid-book-copy">
          <div className="library-label">
            <BookOpen size={19} />
            <span>BOOK 03 / VOLUME 1 / FREE PDF</span>
            <span className="library-free">A4 PORTRAIT EDITION</span>
          </div>
          <h2>{powerUserBook.title}</h2>
          <p className="ebook-lede">{powerUserBook.description}</p>
          <div className="paid-book-actions">
            <a href={powerUserBook.file} download className="button button-copper">
              Download free Volume 1 <Download size={17} />
            </a>
          </div>
          <p className="ebook-note">Volume 1 is free. Volumes 2–5 are planned as paid editions.</p>
        </div>
        <article className="paid-book-panel">
          <span className="ebook-panel-label">ABOUT THIS BOOK</span>
          <p>{powerUserBook.about}</p>
        </article>
        <FoldableToc
          label="VOLUME SET STRUCTURE"
          chapters={[
            "Volume 1 — Chapters 01–03: AutoCAD Objects, Properties & Layers",
            "Volume 2 — Chapters 04–06: Text, Blocks & Dimensions",
            "Volume 3 — Chapters 07–08: Xrefs, Fields & Dynamic Information",
            "Volume 4 — Chapters 09–11: Professional CAD Standards & Automation",
            "Volume 5 — Chapters 12–13: Plot, Publish, Troubleshooting & Quality Control",
          ]}
          panelClassName="paid-book-panel"
          numbered
        />
        <FoldableToc
          label="TABLE OF CONTENTS / VOLUME 1"
          chapters={powerUserBook.chapters}
          panelClassName="paid-book-panel"
          numbered
        />
      </section>

      <section className="shell power-user-volume-set" id="book-03-volumes">
        <div className="library-label">
          <BookOpen size={19} />
          <span>MASTERING AUTOCAD POWER USER GUIDE / VOLUMES 2–5</span>
          <span className="library-free">PAID EDITIONS</span>
        </div>
        <p className="volume-set-intro">
          The following volume covers and contents are taken from the Master Table of Contents included in Volume 1. Contact us for paid-volume availability.
        </p>
        <div className="power-user-volume-grid">
          {powerUserVolumes.map(volume => (
            <article className="power-user-volume-card" key={volume.number}>
              <div className="power-user-volume-cover">
                <img src={volume.cover} alt={`${volume.title} cover`} />
              </div>
              <div className="power-user-volume-copy">
                <span className="ebook-kicker">{volume.number} / {volume.price ?? "PAID VERSION"}</span>
                <h3>{volume.title}</h3>
                <p>{volume.description}</p>
                <a href="/payment" className="text-link">
                  Contact to get this volume <ArrowUpRight size={17} />
                </a>
                <details className="volume-toc-details">
                  <summary>View full table of contents</summary>
                  <ol className="volume-toc-list">
                    {volume.chapters?.map(chapter => <li key={chapter}>{chapter}</li>)}
                  </ol>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell paid-book-detail power-user-book-detail" id="book-04">
        <div className="paid-book-cover-wrap">
          <img src={revitPowerUserBook.cover} alt={`${revitPowerUserBook.title} cover`} />
        </div>
        <div className="paid-book-copy">
          <div className="library-label">
            <BookOpen size={19} />
            <span>BOOK 04 / PAID EDITION</span>
            <span className="library-free">{revitPowerUserBook.price}</span>
          </div>
          <h2>{revitPowerUserBook.title}</h2>
          <p className="ebook-lede">{revitPowerUserBook.description}</p>
          <div className="paid-book-actions">
            <a href="/payment" className="button button-copper">
              Contact to get this book <ArrowUpRight size={17} />
            </a>
            <a href={revitPowerUserBook.sampleFile} target="_blank" rel="noreferrer" className="button button-outline">
              Read sample chapters <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <article className="paid-book-panel">
          <span className="ebook-panel-label">ABOUT THIS BOOK</span>
          <p>{revitPowerUserBook.about}</p>
        </article>
        <FoldableToc
          label="TABLE OF CONTENTS"
          chapters={revitPowerUserBook.chapters}
          panelClassName="paid-book-panel"
          numbered
        />
      </section>

      <section className="shell books-section sample-resources-section">
        <div className="library-label">
          <FileText size={19} />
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
                <a className="download-icon" href={book.file} download aria-label={`Download ${book.title}`}>
                  <Download size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="editorial-note">
          <span className="small-cross">+</span>
          <p>
            The sample guides are free Myanmar technical PDFs. They offer general information, not professional design advice.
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
          Start with a clearer brief. Understand the fundamentals. Ask how every system connects. The right questions make a meaningful difference.
        </p>
        <a href={featuredBook.file} download className="button button-outline">
          Download the free guide <ArrowRight size={17} />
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
              Original general information. Not a substitute for qualified engineering design. Download the PDF guide for offline reading.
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
