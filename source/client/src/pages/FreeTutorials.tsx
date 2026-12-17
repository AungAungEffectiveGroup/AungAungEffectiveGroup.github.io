import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, Download, FileText, Play, PlayCircle, Search } from "lucide-react";
import { Link, useRoute } from "wouter";
import { PageHeading, PageMeta, ProjectCTA } from "@/components/site/Layout";
import { getTutorial, tutorials, type TutorialCourse, type TutorialResource } from "@/data/tutorials";
import { officeTracks, type OfficeLesson, type OfficeTrack } from "@/data/officeTutorial";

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
      <div className="tutorial-card-top"><span className="tutorial-number">{course.number}</span><span className={`tutorial-level ${course.level === "Coming soon" ? "is-soon" : ""}`}>{course.level}</span></div>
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
      <section className="tutorial-intro shell"><div className="tutorial-intro-copy"><span className="overline">A GROWING LEARNING LIBRARY</span><h2>Build the skill.<br /><em>Keep the context.</em></h2><p>Each course is designed as a clear starting point. Use the lesson outline to understand the path, then continue into the related eBooks and technical notes already available in the library.</p></div><div className="tutorial-intro-stat"><span>{String(tutorials.length).padStart(2, "0")}</span><p>learning paths mapped across CAD, BIM, AI and project-control technology</p></div></section>
      <section className="shell tutorial-grid" aria-label="Free tutorial courses">{tutorials.map(course => <CourseCard key={course.slug} course={course} />)}</section>
      <section className="shell tutorial-library-callout"><div><span className="overline">CONNECTED RESOURCES</span><h2>Read alongside the course.</h2><p>Original eBooks, sample chapters and Myanmar engineering notes are linked to each learning path.</p></div><Link href="/books" className="button button-outline">Explore Books & Resources <ArrowRight size={17} /></Link></section>
      <ProjectCTA />
    </>
  );
}

function OfficePlayer({ track, lesson, refreshKey, iframeRef }: { track: OfficeTrack; lesson?: OfficeLesson; refreshKey: number; iframeRef: React.RefObject<HTMLIFrameElement | null> }) {
  const hasVideo = Boolean(lesson?.videoId && !lesson.videoId.startsWith("REPLACE_"));
  const hasPlaylist = Boolean(track.playlistId && !track.playlistId.startsWith("REPLACE_"));
  const src = hasVideo
    ? `https://www.youtube-nocookie.com/embed/${lesson?.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : hasPlaylist
      ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(track.playlistId)}&rel=0&modestbranding=1&playsinline=1`
      : "";

  return (
    <div className={`office-player office-player-${track.accent}`}>
      {src ? (
        <iframe key={`${track.id}-${refreshKey}`} ref={iframeRef} src={src} title={`${track.label} — Microsoft Office to Control Project`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
      ) : (
        <div className="office-player-placeholder"><PlayCircle size={30} /><strong>YouTube player ready</strong><span>Playlist ID or Video ID ထည့်ပြီး စတင်အသုံးပြုနိုင်ပါပြီ။</span></div>
      )}
    </div>
  );
}

function OfficeCourseExperience() {
  const [activeTrackId, setActiveTrackId] = useState<OfficeTrack["id"]>("word");
  const [selectedLessonId, setSelectedLessonId] = useState("L01");
  const [query, setQuery] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const track = officeTracks.find((item) => item.id === activeTrackId) ?? officeTracks[0];
  const selectedLesson = track.lessons.find((lesson) => lesson.id === selectedLessonId);
  const filteredLessons = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return track.lessons;
    return track.lessons.filter((lesson) => `${lesson.id} ${lesson.title} ${lesson.duration}`.toLowerCase().includes(normalized));
  }, [query, track]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "stopVideo", args: [] }), "*");
    }
    setSelectedLessonId("L01");
    setQuery("");
    setRefreshKey((value) => value + 1);
  }, [activeTrackId]);

  const chooseLesson = (lesson: OfficeLesson) => {
    setSelectedLessonId(lesson.id);
    if (lesson.videoId) setRefreshKey((value) => value + 1);
  };

  return (
    <>
      <PageMeta title="Microsoft Office to Control Project — Effective Engineering Group" description="A practical Word, Excel and PowerPoint tutorial series for project control, reporting and documentation." />
      <section className="tutorial-course-hero shell"><div className="tutorial-breadcrumb"><Link href="/free-tutorials">Free Tutorials</Link><span>/</span><span>Office Control</span></div><div className="tutorial-course-hero-grid"><div><div className="eyebrow"><span />OFFICE / PROJECT CONTROL</div><h1>Microsoft Office<br /><em>to Control Project.</em></h1><p className="tutorial-course-lede">Word, Excel and PowerPoint ကို project brief, register, decision, reporting နဲ့ handover workflow တွေအဖြစ် ချိတ်ဆက်အသုံးပြုနိုင်အောင် lesson-by-lesson လေ့လာနိုင်မယ့် long-form tutorial series ဖြစ်ပါတယ်။</p><div className="tutorial-course-meta"><span>Self-paced</span><span>03 tracks</span><span>30 lessons / track</span></div></div><div className="tutorial-course-emblem"><span>01</span><small>EEG<br />LEARNING<br />PATH</small></div></div></section>
      <section className="shell office-course" aria-label="Microsoft Office to Control Project lessons">
        <div className="office-tabs" role="tablist" aria-label="Office tutorial tracks">
          {officeTracks.map((item) => <button key={item.id} type="button" role="tab" aria-selected={activeTrackId === item.id} className={`office-tab office-tab-${item.accent} ${activeTrackId === item.id ? "is-active" : ""}`} onClick={() => setActiveTrackId(item.id)}><span>{item.id === "word" ? "01" : item.id === "excel" ? "02" : "03"}</span>{item.label}</button>)}
        </div>
        <div className="office-player-wrap"><OfficePlayer track={track} lesson={selectedLesson} refreshKey={refreshKey} iframeRef={iframeRef} /><div className="office-series-note"><span className="office-note-label">{track.label.toUpperCase()} · SERIES NOTE</span><p>{track.summary}</p></div></div>
        <div className="office-curriculum-head"><div><span className="tutorial-section-label"><PlayCircle size={17} /><span>CURRICULUM / {track.lessons.length} LESSONS</span></span><h2>Choose a lesson and keep moving.</h2></div><label className="office-search"><Search size={17} /><span className="sr-only">Search lessons</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search lesson, title or duration" /></label></div>
        <div className="office-table-scroll"><table className="office-table"><thead><tr><th>No.</th><th>Lesson title</th><th>Duration</th><th aria-label="Play lesson" /></tr></thead><tbody>{filteredLessons.length ? filteredLessons.map((lesson) => <tr key={lesson.id} className={selectedLessonId === lesson.id ? "is-selected" : ""}><td><span className="office-lesson-number">{lesson.id}</span></td><td><strong>{lesson.title}</strong>{selectedLessonId === lesson.id && <small>Currently selected</small>}</td><td>{lesson.duration}</td><td><button type="button" className="office-play-button" onClick={() => chooseLesson(lesson)} aria-label={`Play ${lesson.id} ${lesson.title}`}><Play size={13} fill="currentColor" /> <span>Play</span></button></td></tr>) : <tr><td colSpan={4} className="office-empty">Result မတွေ့ပါ</td></tr>}</tbody></table></div>
        <p className="office-config-note">YouTube playlist/video IDs မထည့်ရသေးပါက player မှာ setup placeholder ပြပါမယ်။ `src/client/src/data/officeTutorial.ts` ထဲက `playlistId` နဲ့ lesson တစ်ခုချင်းစီရဲ့ `videoId` ကို ဖြည့်သွင်းပြီး တိုက်ရိုက်အသုံးပြုနိုင်ပါတယ်။</p>
      </section>
      <section className="shell tutorial-course-layout"><div className="tutorial-course-main"><div className="tutorial-section-label"><Check size={18} /><span>BY THE END OF THIS PATH</span></div><h2>Make project information easier to control.</h2><ul className="tutorial-outcome-list">{["Office tool တစ်ခုချင်းစီကို project-control responsibility နဲ့ချိတ်ဆက်နိုင်မယ်", "Briefs, registers, reports နဲ့ decisions တွေကို ပိုရှင်းလင်းစွာ ပြင်ဆင်နိုင်မယ်", "Planning ကနေ review နဲ့ handover အထိ information flow တစ်ခု တည်ဆောက်နိုင်မယ်"].map((outcome) => <li key={outcome}><Check size={16} />{outcome}</li>)}</ul></div><aside className="tutorial-course-side"><div className="tutorial-side-panel"><span className="tutorial-section-label"><FileText size={17} /><span>READ WITH THIS COURSE</span></span><p>Project control ကို technical reference တွေနဲ့ ဆက်လက်လေ့လာနိုင်ပါတယ်။</p><div className="tutorial-resource-list">{(getTutorial("microsoft-office-control-project")?.resources ?? []).map((resource) => <ResourceLink resource={resource} key={resource.label} />)}</div></div></aside></section>
      <section className="shell tutorial-next-course"><div><span className="overline">KEEP EXPLORING</span><h2>Find another learning path.</h2></div><Link href="/free-tutorials" className="button button-copper">Back to all tutorials <ArrowRight size={17} /></Link></section>
    </>
  );
}

function CoursePage({ course }: { course: TutorialCourse }) {
  if (course.slug === "microsoft-office-control-project") return <OfficeCourseExperience />;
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
