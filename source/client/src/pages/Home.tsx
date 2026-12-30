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
  Factory,
  Plus,
} from "lucide-react";
import { PageMeta, ProjectCTA } from "@/components/site/Layout";
import { services, projects, ebookCatalog } from "@/data/content";
import { useLanguage } from "@/contexts/LanguageContext";
import { localize } from "@/data/language";
const icons = [Layers3, Building2, Cable, Compass, Factory];
const homeEbooks = ebookCatalog;

export default function Home() {
  const [activeEbookIndex, setActiveEbookIndex] = useState(0);
  const { language } = useLanguage();
  const activeEbook = homeEbooks[activeEbookIndex];

  const showPreviousEbook = () => {
    setActiveEbookIndex(
      index => (index - 1 + homeEbooks.length) % homeEbooks.length
    );
  };

  const showNextEbook = () => {
    setActiveEbookIndex(index => (index + 1) % homeEbooks.length);
  };

  return (
    <>
      <PageMeta
        title="Effective Engineering Group — Engineering, CAD, Training & eBooks"
        description="Effective Engineering Group provides practical engineering, CAD and BIM resources, free training, and eBooks by Aung Myat Kyaw."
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
              {language === "my"
                ? "2012 ခုနှစ်မှစတင်သော ENGINEERING အရည်အသွေး"
                : "ENGINEERING EXCELLENCE SINCE 2012"}
            </div>
            <h1>
              {language === "my" ? "Engineering ကို" : "Engineering"}
              <br />
              {language === "my" ? "နောက်တစ်ဆင့်သို့ " : "what’s "}
              <em>{language === "my" ? "အတူဖော်ဆောင်ပါ။" : "next."}</em>
            </h1>
            <p>
              {language === "my"
                ? "ရှုပ်ထွေးသော စိန်ခေါ်မှုများကို ရေရှည်အသုံးဝင်မည့် ဖြေရှင်းချက်များအဖြစ် ပြောင်းလဲပေးပါသည်။"
                : "Turning complex challenges into lasting solutions."}
              <br className="desktop-break" /> Precision in every detail.
              {language === "my"
                ? "Project တိုင်းတွင် ရည်ရွယ်ချက်ရှိစွာ ဆောင်ရွက်ပါသည်။"
                : "Purpose in every project."}
            </p>
            <div className="hero-buttons">
              <Link href="/contact" className="button button-copper">
                {localize("Discuss your requirements", language)}{" "}
                <ArrowUpRight size={18} />
              </Link>
              <Link href="/projects" className="button button-plain">
                {localize("View Projects", language)} <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="hero-side-label">
            {language === "my"
              ? "STRUCTURE နှင့် SYSTEMS ပေါင်းစည်းမှု"
              : "STRUCTURE MEETS SYSTEMS"}
          </div>
          <div className="hero-bottom">
            <a href="#expertise" className="scroll-cue">
              <span className="scroll-circle">
                <ArrowDown size={15} />
              </span>
              {language === "my"
                ? "လေ့လာရန် Scroll လုပ်ပါ"
                : "SCROLL TO EXPLORE"}
            </a>
            <span className="hero-image-caption">
              <span className="small-cross">+</span>{" "}
              {language === "my"
                ? "STRUCTURE, SYSTEMS နှင့် DELIVERY"
                : "STRUCTURE, SYSTEMS, AND DELIVERY"}
            </span>
          </div>
        </div>
        <div className="hero-coordinate" aria-hidden="true">
          {language === "my"
            ? "EEG — 01 / မနက်ဖြန်အတွက် ဖန်တီးထားသည်"
            : "EEG — 01 / ENGINEERED FOR TOMORROW"}
        </div>
      </section>
      <section className="principles-strip">
        <div className="shell principles-inner">
          <div>
            <strong>
              2012<span>↗</span>
            </strong>
            <p>
              {language === "my"
                ? "အရည်အသွေးအပေါ် အခြေခံထားသည်"
                : "A foundation of excellence"}
            </p>
          </div>
          <div>
            <strong>
              05<span>↗</span>
            </strong>
            <p>
              {language === "my"
                ? "ချိတ်ဆက်ထားသော Engineering disciplines"
                : "Connected engineering disciplines"}
            </p>
          </div>
          <div>
            <strong>
              One<span>↗</span>
            </strong>
            <p>
              {language === "my"
                ? "Discipline များအကြား Integrated delivery"
                : "Integrated delivery across disciplines"}
            </p>
          </div>
          <div className="strip-message">
            <span className="small-cross">+</span>
            <p>
              {language === "my"
                ? "တိကျမှုအပေါ် တည်ဆောက်ထားသည်။"
                : "Built on precision."}
              <br />
              <b>
                {language === "my"
                  ? "ဖြစ်နိုင်ခြေများဖြင့် ရှေ့ဆက်သည်။"
                  : "Driven by possibility."}
              </b>
            </p>
          </div>
        </div>
      </section>
      <section className="section shell" id="expertise">
        <div className="section-top">
          <div>
            <div className="eyebrow">
              <span />
              {localize("OUR EXPERTISE", language)}
            </div>
            <h2>
              {language === "my"
                ? "Engineering disciplines များ။"
                : "Engineering disciplines."}
              <br />
              <em>
                {language === "my" ? "တိကျသော ရလဒ်များ။" : "Specific outcomes."}
              </em>
            </h2>
          </div>
          <div className="section-top-right">
            <p>
              {language === "my"
                ? "Structural, Civil, MEP နှင့် Project Consultancy။"
                : "Structural, civil, MEP and project consultancy."}
              <br />
              {language === "my"
                ? "အဆင့်တိုင်းတွင် လက်တွေ့ကျသော ဆုံးဖြတ်ချက်များ။"
                : "Practical decisions at every scale."}
            </p>
            <Link href="/contact" className="text-link">
              {localize("Discover our capabilities", language)}{" "}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="service-cards">
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <Link key={service.id} href="/contact" className="service-card">
                <div className="service-card-top">
                  <Icon size={29} strokeWidth={1.2} />
                  <span>0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <div className="service-card-bottom">
                  <span>{localize("Discuss this discipline", language)}</span>
                  <ArrowUpRight size={21} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section
        className="home-ebooks-section section"
        aria-labelledby="home-ebooks-title"
      >
        <div className="shell">
          <div className="section-top">
            <div>
              <div className="eyebrow">
                <BookOpen size={18} />
                {language === "my"
                  ? "AUNG MYAT KYAW ရေးသားသော eBOOKS များ"
                  : "eBOOKS WRITTEN BY AUNG MYAT KYAW"}
              </div>
              <h2 id="home-ebooks-title">
                {language === "my"
                  ? "လက်တွေ့အသုံးချနိုင်သော Knowledge။"
                  : "Applied knowledge."}
                <br />
                <em>
                  {language === "my"
                    ? "Working teams အတွက်။"
                    : "For working teams."}
                </em>
              </h2>
            </div>
            <div className="section-top-right">
              <p>
                {language === "my"
                  ? "Aung Myat Kyaw ရေးသားသော CAD, BIM နှင့် Design-technology eBooks များကို Free, Paid နှင့် Upcoming titles အဖြစ် လေ့လာနိုင်ပါသည်။"
                  : "CAD, BIM and design-technology eBooks by Aung Myat Kyaw, with free, paid and upcoming titles."}
              </p>
              <Link href="/books" className="text-link">
                {localize("View the complete catalogue", language)}{" "}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <div
            className="home-ebooks-carousel"
            aria-label="Browse eBooks written by Aung Myat Kyaw"
          >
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
              aria-label={`${activeEbook.title} — ${activeEbook.status === "free" ? "free PDF" : (activeEbook.price ?? "coming soon")}`}
            >
              {activeEbook.cover ? (
                <div className="home-ebook-cover">
                  <img
                    src={activeEbook.cover}
                    alt={`${activeEbook.title} cover`}
                    loading="lazy"
                  />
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
                  <span>
                    {activeEbook.status === "free"
                      ? "FREE PDF"
                      : (activeEbook.price ?? "PAID VERSION")}
                  </span>
                </div>
                <h3>{activeEbook.title}</h3>
                <span className="text-link">
                  Explore book <ArrowUpRight size={16} />
                </span>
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
      <section className="shell tutorial-library-callout home-training-callout">
        <div>
          <span className="overline">{language === "my" ? "TRAINING / KNOWLEDGE SHARING" : "TRAINING / KNOWLEDGE SHARING"}</span>
          <h2>{language === "my" ? "လက်တွေ့လေ့လာပါ။" : "Practical lessons."}<br /><em>{language === "my" ? "အသိပညာကို မျှဝေပါ။" : "Knowledge, shared."}</em></h2>
          <p>{language === "my" ? "Tekla Structures အခမဲ့ video သင်ခန်းစာများနှင့် လက်ရှိ educational programmes များကို အစဉ်လိုက်လေ့လာပါ။" : "Explore the free Tekla Structures video series and current educational programmes."}</p>
        </div>
        <Link href="/training" className="button button-outline">
          {language === "my" ? "Training အားလုံးကို ကြည့်ရန်" : "Explore Training"} <ArrowRight size={17} />
        </Link>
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
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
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
            Illustrative references for integrated structural, civil, and
            building-systems studies.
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
            <em>A coordinated approach.</em>
          </h2>
          <p>
            Good engineering starts with the brief, the site, the people who use
            the space, and the decisions that shape delivery.
          </p>
          <p>
            Effective Engineering Group connects structural, civil, MEP, and
            project decisions so the technical work supports construction and
            long-term use.
          </p>
          <Link href="/contact" className="text-link">
            Let’s shape what comes next <ArrowUpRight size={17} />
          </Link>
          <Link href="/about-aung-myat-kyaw" className="text-link">
            About Aung Myat Kyaw <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
