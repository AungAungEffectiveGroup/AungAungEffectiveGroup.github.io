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
import TrainingKnowledgeCTA from "@/components/site/TrainingKnowledgeCTA";
import Modal from "@/components/site/Modal";
import { books, ebookCatalog, powerUserVolumes } from "@/data/content";
import { useLanguage } from "@/contexts/LanguageContext";
import { localize } from "@/data/language";
import { localizeBookList, localizeBookText } from "@/data/bookLanguage";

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
  const { language } = useLanguage();
  const chapterList = chapters ?? [];
  const list = () => (
    <ol className="ebook-toc-list">
      {chapterList.map((chapter, index) => (
        <li key={chapter}>
          {numbered && <span>{String(index + 1).padStart(2, "0")}</span>}
          {localizeBookText(chapter, language)}
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <article className={`${panelClassName} book-toc-desktop`}>
        <details className="book-toc-foldable">
          <summary><span className="ebook-panel-label">{localize(label, language)}</span><span>{localize("View chapters", language)}</span></summary>
          {heading && <h3>{localizeBookText(heading, language)}</h3>}
          {list()}
        </details>
      </article>
      <article className={`${panelClassName} book-toc-mobile`}>
        <details className="book-toc-foldable">
          <summary><span className="ebook-panel-label">{localize(label, language)}</span><span>{localize("View chapters", language)}</span></summary>
          {heading && <h3>{localizeBookText(heading, language)}</h3>}
          {list()}
        </details>
      </article>
    </>
  );
}

export default function Books() {
  const [selected, setSelected] = useState<(typeof books)[number] | null>(null);
  const { language } = useLanguage();
  const featuredBook = ebookCatalog[0];
  const paidBook = ebookCatalog[1];
  const powerUserBook = ebookCatalog[2];
  const revitPowerUserBook = ebookCatalog.find(book => book.number === "04")!;
  const aiPractitionerBook = ebookCatalog.find(book => book.number === "15.1")!;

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
      <TrainingKnowledgeCTA className="books-training-cta" />

      <section className="shell catalogue-section catalogue-section-top" id="catalogue">
        <div className="library-label">
          <BookOpen size={19} />
          <span>{localize("COMPLETE EBOOK CATALOGUE", language)}</span>
          <span className="library-free">{ebookCatalog.length} {language === "my" ? "စာအုပ်" : "TITLES"}</span>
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
                            : book.number === "15.1"
                              ? "#book-15-1"
                              : `/books#catalogue-book-${book.number.replace(".", "-")}`;
            return (
              <article id={`catalogue-book-${book.number.replace(".", "-")}`} className={`catalogue-row ${book.status === "free" ? "catalogue-row-featured" : ""}`} key={book.number}>
                <span className="catalogue-number">{book.number}</span>
                <h2><a href={target}>{localizeBookText(book.title, language)}</a></h2>
                <span className={`catalogue-status ${book.status}`}>
                  {book.status === "free"
                    ? language === "my" ? "အခမဲ့ ရရှိနိုင်ပါပြီ" : "FREE NOW"
                    : book.status === "paid"
                      ? book.price ?? (language === "my" ? "Paid" : "PAID")
                      : language === "my" ? "မကြာမီ" : "COMING SOON"}
                </span>
                {book.file && (
                  <a href={book.file} download className="catalogue-download" aria-label={`${localize("Download PDF", language)} ${localizeBookText(book.title, language)}`}>
                    <Download size={17} />
                  </a>
                )}
                {book.status === "paid" && (
                  <a href="/payment" className="catalogue-buy">
                    {language === "my" ? "ဝယ်ရန်" : "Buy"} <ArrowUpRight size={15} />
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
          <h2>{localizeBookText(featuredBook.title, language)}</h2>
          <p className="ebook-lede">
            {localizeBookText(featuredBook.description, language)}
          </p>
          <p className="ebook-about">
            {language === "my" ? "ဤ Guide သည် Express Tools ၏ What, Why နှင့် How ကို အခြေခံ၍ စီစဉ်ထားပါသည်။ Programming သို့မဟုတ် API manual အဖြစ်မဟုတ်ဘဲ အသင့်ရှိပြီးသား Tools များကို နားလည်အသုံးချလိုသော AutoCAD users များအတွက် လက်တွေ့ Reference အဖြစ် ရေးသားထားပါသည်။" : "This guide is organised around the What, Why and How of Express Tools. It is designed as a practical reference for AutoCAD users who want to understand and apply ready-made tools without treating the book as a programming or API manual."}
          </p>
          <div className="ebook-actions">
            <a href={featuredBook.file} download className="button button-copper">
              {language === "my" ? "အခမဲ့ eBook Download လုပ်ရန်" : "Download free eBook"} <Download size={17} />
            </a>
            <a href={featuredBook.sampleFile} target="_blank" rel="noreferrer" className="button button-outline">
              {language === "my" ? "Sample chapter ဖတ်ရန်" : "Read sample chapter"} <ArrowUpRight size={17} />
            </a>
          </div>
          <p className="ebook-note">
            {language === "my" ? "အခမဲ့ Educational version ဖြစ်ပါသည်။ ပြန်လည်ဖြန့်ဝေခြင်းနှင့် ပြန်လည်ရောင်းချခြင်း မပြုရပါ။" : "Free educational version. Redistribution and resale are not permitted."}
          </p>
        </div>
        <div className="ebook-cover-wrap">
          <img
            src={featuredBook.cover}
            alt={`${featuredBook.title} cover`}
            className="ebook-cover-image"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className="shell ebook-details-grid">
        <article className="ebook-detail-panel">
          <span className="ebook-panel-label">{language === "my" ? "ဤစာအုပ်အကြောင်း" : "ABOUT THIS BOOK"}</span>
          <h3>{language === "my" ? "Reference ကို ဦးစားပေးပြီး Practice ဆက်လုပ်ပါ။" : "Reference first. Practice next."}</h3>
          <p>
            {language === "my" ? "Aung Myat Kyaw ရေးသားပြီး Effective Engineering Group မှ ထုတ်ဝေသည့် ဤ Free version တွင် AutoCAD Express Tools များကို Category-based reference format ဖြင့် စုစည်းထားပါသည်။ Command တစ်ခုချင်းစီ၏ လုပ်ဆောင်ချက်၊ အသုံးဝင်ပုံနှင့် လက်တွေ့ CAD workflow ထဲတွင် မည်သို့အသုံးချနိုင်သည်ကို နားလည်စေရန် ရှင်းပြထားပါသည်။" : "Written by Aung Myat Kyaw and published by Effective Engineering Group, this free version brings together AutoCAD Express Tools in a category-based reference format. Each command is presented to help readers understand what it does, why it is useful and how it can fit into a practical CAD workflow."}
          </p>
          <p>
            {language === "my" ? "ဤစာအုပ်သည် Educational use အတွက်ဖြစ်ပြီး Official Autodesk documentation၊ Professional advice သို့မဟုတ် Project-specific standards အစားထိုးမဟုတ်ပါ။" : "The book is intended for educational use and is not a substitute for official Autodesk documentation, professional advice or project-specific standards."}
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
          <img src={paidBook.cover} alt={`${paidBook.title} cover`} loading="lazy" decoding="async" />
        </div>
        <div className="paid-book-copy">
          <div className="library-label">
            <BookOpen size={19} />
            <span>BOOK 02 / PAID EDITION</span>
            <span className="library-free">{paidBook.price}</span>
          </div>
          <h2>{localizeBookText(paidBook.title, language)}</h2>
          <p className="ebook-lede">{localizeBookText(paidBook.description, language)}</p>
          <div className="paid-book-actions">
            <a href="/payment" className="button button-copper">
              {language === "my" ? "ဤစာအုပ်ရရှိရန် ဆက်သွယ်ပါ" : "Contact to get this book"} <ArrowUpRight size={17} />
            </a>
            <a href={paidBook.sampleFile} target="_blank" rel="noreferrer" className="button button-outline">
              {language === "my" ? "Sample chapters ဖတ်ရန်" : "Read sample chapters"} <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <article className="paid-book-panel">
          <span className="ebook-panel-label">{language === "my" ? "ဤစာအုပ်အကြောင်း" : "ABOUT THIS BOOK"}</span>
          <p>{localizeBookText(paidBook.about, language)}</p>
        </article>
        <FoldableToc
          label="TABLE OF CONTENTS"
          chapters={paidBook.chapters}
          panelClassName="paid-book-panel"
        />
      </section>

      <section className="shell paid-book-detail power-user-book-detail" id="book-03">
        <div className="paid-book-cover-wrap">
          <img src={powerUserBook.cover} alt={`${powerUserBook.title} cover`} loading="lazy" decoding="async" />
        </div>
        <div className="paid-book-copy">
          <div className="library-label">
            <BookOpen size={19} />
            <span>BOOK 03 / VOLUME 1 / FREE PDF</span>
            <span className="library-free">A4 PORTRAIT EDITION</span>
          </div>
          <h2>{localizeBookText(powerUserBook.title, language)}</h2>
          <p className="ebook-lede">{localizeBookText(powerUserBook.description, language)}</p>
          <div className="paid-book-actions">
            <a href={powerUserBook.file} download className="button button-copper">
              {language === "my" ? "အခမဲ့ Volume 1 Download လုပ်ရန်" : "Download free Volume 1"} <Download size={17} />
            </a>
          </div>
          <p className="ebook-note">{language === "my" ? "Volume 1 သည် အခမဲ့ဖြစ်ပါသည်။ Volume 2–5 ကို Paid edition များအဖြစ် စီစဉ်ထားပါသည်။" : "Volume 1 is free. Volumes 2–5 are planned as paid editions."}</p>
        </div>
        <article className="paid-book-panel">
          <span className="ebook-panel-label">{language === "my" ? "ဤစာအုပ်အကြောင်း" : "ABOUT THIS BOOK"}</span>
          <p>{localizeBookText(powerUserBook.about, language)}</p>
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
                <img src={volume.cover} alt={`${volume.title} cover`} loading="lazy" decoding="async" />
              </div>
              <div className="power-user-volume-copy">
                <span className="ebook-kicker">{volume.number} / {volume.price ?? "PAID VERSION"}</span>
                <h3>{localizeBookText(volume.title, language)}</h3>
                <p>{localizeBookText(volume.description, language)}</p>
                <a href="/payment" className="text-link">
                  {language === "my" ? "ဤ Volume ရရှိရန် ဆက်သွယ်ပါ" : "Contact to get this volume"} <ArrowUpRight size={17} />
                </a>
                <details className="volume-toc-details">
                  <summary>{language === "my" ? "Table of contents အပြည့်အစုံကို ကြည့်ရန်" : "View full table of contents"}</summary>
                  <ol className="volume-toc-list">
                    {localizeBookList(volume.chapters, language)?.map(chapter => <li key={chapter}>{chapter}</li>)}
                  </ol>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell paid-book-detail power-user-book-detail" id="book-04">
        <div className="paid-book-cover-wrap">
          <img src={revitPowerUserBook.cover} alt={`${revitPowerUserBook.title} cover`} loading="lazy" decoding="async" />
        </div>
        <div className="paid-book-copy">
          <div className="library-label">
            <BookOpen size={19} />
            <span>BOOK 04 / PAID EDITION</span>
            <span className="library-free">{revitPowerUserBook.price}</span>
          </div>
          <h2>{localizeBookText(revitPowerUserBook.title, language)}</h2>
          <p className="ebook-lede">{localizeBookText(revitPowerUserBook.description, language)}</p>
          <div className="paid-book-actions">
            <a href="/payment" className="button button-copper">
              {language === "my" ? "ဤစာအုပ်ရရှိရန် ဆက်သွယ်ပါ" : "Contact to get this book"} <ArrowUpRight size={17} />
            </a>
            <a href={revitPowerUserBook.sampleFile} target="_blank" rel="noreferrer" className="button button-outline">
              {language === "my" ? "Sample chapters ဖတ်ရန်" : "Read sample chapters"} <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <article className="paid-book-panel">
          <span className="ebook-panel-label">{language === "my" ? "ဤစာအုပ်အကြောင်း" : "ABOUT THIS BOOK"}</span>
          <p>{localizeBookText(revitPowerUserBook.about, language)}</p>
        </article>
        <FoldableToc
          label="TABLE OF CONTENTS"
          chapters={revitPowerUserBook.chapters}
          panelClassName="paid-book-panel"
          numbered
        />
      </section>

      <section className="shell paid-book-detail power-user-book-detail" id="book-15-1">
        <div className="paid-book-cover-wrap">
          <img src={aiPractitionerBook.cover} alt={`${aiPractitionerBook.title} cover`} loading="lazy" decoding="async" />
        </div>
        <div className="paid-book-copy">
          <div className="library-label">
            <BookOpen size={19} />
            <span>MULTI-AI PRACTITIONER SERIES · BOOK 1</span>
            <span className="library-free">FREE VERSION</span>
          </div>
          <h2>{localizeBookText(aiPractitionerBook.title, language)}</h2>
          <p className="ebook-lede">{localizeBookText(aiPractitionerBook.description, language)}</p>
          <div className="paid-book-actions">
            <a href={aiPractitionerBook.file} download className="button button-copper">
              {language === "my" ? "အခမဲ့ eBook Download လုပ်ရန်" : "Download free eBook"} <Download size={17} />
            </a>
          </div>
          <p className="ebook-note">
            {language === "my" ? "Educational use အတွက် Free Version ဖြစ်ပါသည်။" : "Free Version for educational use."}
          </p>
        </div>
        <article className="paid-book-panel">
          <span className="ebook-panel-label">{language === "my" ? "ဤစာအုပ်အကြောင်း" : "ABOUT THIS BOOK"}</span>
          <p>{localizeBookText(aiPractitionerBook.about, language)}</p>
        </article>
        <FoldableToc
          label="TABLE OF CONTENTS"
          chapters={aiPractitionerBook.chapters}
          panelClassName="paid-book-panel"
          numbered
        />
      </section>

      <section className="shell books-section sample-resources-section">
        <div className="library-label">
          <FileText size={19} />
          <span>{language === "my" ? "ENGINEERING NOTES / မူရင်း Sample Resources" : "ENGINEERING NOTES / ORIGINAL SAMPLE RESOURCES"}</span>
          <span className="library-free">{language === "my" ? "အခမဲ့ လေ့လာရန်" : "FREE TO EXPLORE"}</span>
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
                <span className="book-cover-title">{localizeBookText(book.title, language)}</span>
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
                <span>{localizeBookText(book.category, language)}</span>
                <span>{book.pages}</span>
              </div>
              <h2>{localizeBookText(book.title, language)}</h2>
              <p>{localizeBookText(book.description, language)}</p>
              <div className="book-actions">
                <button className="text-link" onClick={() => setSelected(book)}>
                  {language === "my" ? "Resource ကို လေ့လာရန်" : "Explore resource"} <ArrowUpRight size={17} />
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
            {language === "my" ? "ဤ Sample guides များသည် အခမဲ့ Myanmar technical PDFs များဖြစ်ပါသည်။ General information ပေးရန်သာဖြစ်ပြီး Professional design advice မဟုတ်ပါ။" : "The sample guides are free Myanmar technical PDFs. They offer general information, not professional design advice."}
          </p>
        </div>
      </section>

      <section className="knowledge-banner shell">
        <div className="eyebrow">
          <span />
          {language === "my" ? "မေးခွန်းကောင်းများက Project ကောင်းများကို တည်ဆောက်ပေးသည်" : "GOOD QUESTIONS BUILD BETTER PROJECTS"}
        </div>
        <h2>
          {language === "my" ? "Learning သည်" : "Learning is part"}
          <br />
          {language === "my" ? "Process ၏ " : "of the "}<em>{language === "my" ? "အစိတ်အပိုင်းဖြစ်သည်။" : "process."}</em>
        </h2>
        <p>
          {language === "my" ? "ပိုမိုရှင်းလင်းသော Brief ဖြင့် စတင်ပါ။ အခြေခံများကို နားလည်ပါ။ System တစ်ခုချင်းစီ မည်သို့ချိတ်ဆက်သည်ကို မေးမြန်းပါ။ မှန်ကန်သော မေးခွန်းများက အဓိပ္ပာယ်ရှိသော ကွာခြားမှုကို ဖြစ်စေပါသည်။" : "Start with a clearer brief. Understand the fundamentals. Ask how every system connects. The right questions make a meaningful difference."}
        </p>
        <a href={featuredBook.file} download className="button button-outline">
          {language === "my" ? "အခမဲ့ Guide Download လုပ်ရန်" : "Download the free guide"} <ArrowRight size={17} />
        </a>
      </section>
      <ProjectCTA />
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={localizeBookText(selected?.title ?? "Engineering resource", language) ?? "Engineering resource"}
        description={localizeBookText(selected?.subtitle ?? "Original sample resource", language) ?? "Original sample resource"}
      >
        {selected && (
          <>
            <span className="resource-pill">
              {language === "my" ? "အခမဲ့ SAMPLE RESOURCE" : "FREE SAMPLE RESOURCE"} · {selected.pages.toUpperCase()}
            </span>
            <p>{selected.description}</p>
            <h3>{language === "my" ? "ဤ Resource ထဲတွင် ပါဝင်သည်များ" : "Inside this resource"}</h3>
            <ul className="dialog-scope">
              {selected.chapters.map(chapter => (
                <li key={chapter}>
                  <Check size={16} />
                  {localizeBookText(chapter, language)}
                </li>
              ))}
            </ul>
            <p className="showcase-note">
              {language === "my" ? "မူရင်း General information ဖြစ်ပါသည်။ Qualified engineering design အတွက် အစားထိုးမဟုတ်ပါ။ Offline reading အတွက် PDF guide ကို Download လုပ်ပါ။" : "Original general information. Not a substitute for qualified engineering design. Download the PDF guide for offline reading."}
            </p>
            <a href={selected.file} download className="button button-copper">
              {language === "my" ? "Resource Download လုပ်ရန်" : "Download resource"} <Download size={17} />
            </a>
          </>
        )}
      </Modal>
    </>
  );
}
