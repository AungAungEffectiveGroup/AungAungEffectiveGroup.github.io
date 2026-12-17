import { ArrowRight, ArrowUpRight, BookOpen, Check, Download, FileText, PlayCircle } from "lucide-react";
import { Link, useRoute } from "wouter";
import { PageHeading, PageMeta, ProjectCTA } from "@/components/site/Layout";
import { getTutorial, tutorials, type TutorialCourse, type TutorialResource } from "@/data/tutorials";

function ResourceLink({ resource }: { resource: TutorialResource }) {
  const isInternal = resource.href.startsWith("/") && !resource.href.endsWith(".pdf");
  const className = "tutorial-resource-link";
  const content = (
    <>
      <span className="tutorial-resource-icon">
        {resource.kind === "ebook" ? <BookOpen size={16} /> : resource.kind === "pdf" ? <Download size={16} /> : <ArrowUpRight size={16} />}
      </span>
      <span>
        <strong>{resource.label}</strong>
        {resource.note && <small>{resource.note}</small>}
      </span>
      <ArrowUpRight size={16} />
    </>
  );
  return isInternal ? <Link href={resource.href} className={className}>{content}</Link> : <a href={resource.href} className={className} target={resource.href.endsWith(".pdf") ? "_blank" : undefined} rel={resource.href.endsWith(".pdf") ? "noreferrer" : undefined}>{content}</a>;
}

function CourseCard({ course }: { course: TutorialCourse }) {
  return (
    <article className="tutorial-card">
      <div className="tutorial-card-top">
        <span className="tutorial-number">{course.number}</span>
        <span className={`tutorial-level ${course.level === "Coming soon" ? "is-soon" : ""}`}>{course.level}</span>
      </div>
      <div className="tutorial-card-mark"><span>{course.shortTitle.slice(0, 2).toUpperCase()}</span></div>
      <span className="tutorial-card-category">{course.category}</span>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <div className="tutorial-card-meta"><span>{String(course.lessons).padStart(2, "0")} lessons planned</span><span>{course.resources.length} linked resources</span></div>
      <Link href={`/free-tutorials/${course.slug}`} className="text-link">Explore course <ArrowUpRight size={17} /></Link>
    </article>
  );
}

function TutorialIndex() {
  return (
    <>
      <PageMeta title="Free Tutorials — Effective Engineering Group" description="Free CAD, BIM and engineering technology tutorials from Effective Engineering Group." />
      <PageHeading eyebrow="LEARN WITH PURPOSE" title="Free tutorials." accent="Practical knowledge, shared." description="Explore structured learning paths for AutoCAD, CAD management, BIM coordination and engineering design technology. Start with a course page, then follow the connected books and free PDFs." />
      <section className="tutorial-intro shell">
        <div className="tutorial-intro-copy"><span className="overline">A GROWING LEARNING LIBRARY</span><h2>Build the skill.<br /><em>Keep the context.</em></h2><p>Each course is designed as a clear starting point. Use the lesson outline to understand the path, then continue into the related eBooks and technical notes already available in the library.</p></div>
        <div className="tutorial-intro-stat"><span>{String(tutorials.length).padStart(2, "0")}</span><p>learning paths mapped across CAD, BIM, AI and project-control technology</p></div>
      </section>
      <section className="shell tutorial-grid" aria-label="Free tutorial courses">{tutorials.map(course => <CourseCard key={course.slug} course={course} />)}</section>
      <section className="shell tutorial-library-callout"><div><span className="overline">CONNECTED RESOURCES</span><h2>Read alongside the course.</h2><p>Original eBooks, sample chapters and Myanmar engineering notes are linked to each learning path.</p></div><Link href="/books" className="button button-outline">Explore Books & Resources <ArrowRight size={17} /></Link></section>
      <ProjectCTA />
    </>
  );
}

function CoursePage({ course }: { course: TutorialCourse }) {
  return (
    <>
      <PageMeta title={`${course.title} Tutorial — Effective Engineering Group`} description={course.description} />
      <section className="tutorial-course-hero shell"><div className="tutorial-breadcrumb"><Link href="/free-tutorials">Free Tutorials</Link><span>/</span><span>{course.shortTitle}</span></div><div className="tutorial-course-hero-grid"><div><div className="eyebrow"><span />{course.category}</div><h1>{course.title}<br /><em>{course.accent}</em></h1><p className="tutorial-course-lede">{course.description}</p><div className="tutorial-course-meta"><span>{course.level}</span><span>{String(course.lessons).padStart(2, "0")} lessons planned</span><span>Self-paced</span></div></div><div className="tutorial-course-emblem"><span>{course.number}</span><small>EEG<br />LEARNING<br />PATH</small></div></div></section>
      <section className="shell tutorial-course-layout"><div className="tutorial-course-main"><div className="tutorial-section-label"><PlayCircle size={18} /><span>COURSE ROADMAP</span></div><h2>Learn in a connected sequence.</h2><p className="tutorial-course-intro">This course page is the home for the learning path. Lesson content can be added progressively while the structure stays stable for learners, search engines and future video links.</p><ol className="tutorial-lesson-list">{course.lessonsList.map((lesson, index) => <li key={lesson}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{lesson}</strong><small>Lesson {String(index + 1).padStart(2, "0")} · Course outline</small></div><ArrowUpRight size={16} /></li>)}</ol><div className="tutorial-outcomes"><span className="tutorial-section-label"><Check size={17} /><span>BY THE END OF THIS PATH</span></span><ul>{course.outcomes.map(outcome => <li key={outcome}><Check size={16} />{outcome}</li>)}</ul></div></div><aside className="tutorial-course-side"><div className="tutorial-side-panel"><span className="tutorial-section-label"><FileText size={17} /><span>READ WITH THIS COURSE</span></span><p>Continue the learning with related books and technical PDFs from the Effective Engineering Group library.</p><div className="tutorial-resource-list">{course.resources.map(resource => <ResourceLink resource={resource} key={resource.label} />)}</div></div><div className="tutorial-side-panel tutorial-side-note"><span className="overline">NEXT STEP</span><h3>Have a question about the path?</h3><Link href="/contact" className="text-link">Start a conversation <ArrowUpRight size={17} /></Link></div></aside></section>
      <section className="shell tutorial-next-course"><div><span className="overline">KEEP EXPLORING</span><h2>Find another learning path.</h2></div><Link href="/free-tutorials" className="button button-copper">Back to all tutorials <ArrowRight size={17} /></Link></section>
    </>
  );
}

export default function FreeTutorials() {
  const [match, params] = useRoute("/free-tutorials/:slug");
  if (match && params?.slug) {
    const course = getTutorial(params.slug);
    if (course) return <CoursePage course={course} />;
  }
  return <TutorialIndex />;
}
