import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, PlayCircle, Send, Youtube } from "lucide-react";
import { Link, useRoute } from "wouter";
import NotFound from "@/pages/NotFound";
import { PageHeading, PageMeta } from "@/components/site/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { teklaBookLinks, teklaChannelUrl, telegramUrl } from "@/data/teklaTraining";
import {
  tekla2020CourseLessonCountLabel,
  tekla2020Lessons,
  tekla2020PlaylistId,
  tekla2020PlaylistUrl,
  tekla2020PublishedLessonCount,
  tekla2020SeriesPath,
} from "@/data/tekla2020Training";

function Tekla2020RelatedLinks() {
  const { language } = useLanguage();
  return (
    <aside className="tekla-related-links">
      <div className="tutorial-side-panel">
        <span className="tutorial-section-label"><BookOpen size={17} /><span>{language === "my" ? "ဆက်စပ် eBook များ" : "RELATED EBOOKS"}</span></span>
        <p>{language === "my" ? "Tekla Structures ဆိုင်ရာ လမ်းညွှန်စာအုပ်များကို စာအုပ်စာရင်းတွင် ကြည့်ရှုနိုင်ပါသည်။" : "Browse related Tekla Structures guides in the eBook catalogue."}</p>
        <div className="tutorial-resource-list">
          {teklaBookLinks.map(book => (
            <Link key={book.label} href={book.href} className="tutorial-resource-link">
              <span className="tutorial-resource-icon"><BookOpen size={16} /></span>
              <span><strong>{book.label}</strong><small>{language === "my" ? "မကြာမီ ထွက်ရှိမည့် eBook" : book.note}</small></span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </div>
      <div className="tutorial-side-panel">
        <span className="tutorial-section-label"><Send size={17} /><span>{language === "my" ? "ဆက်သွယ်ရန်" : "STAY CONNECTED"}</span></span>
        <p>{language === "my" ? "သင်ခန်းစာအသစ်များနှင့် မေးခွန်းများအတွက် Telegram နှင့် YouTube တွင် ဆက်သွယ်နိုင်ပါသည်။" : "Follow new lessons or connect with Aung Myat Kyaw on Telegram."}</p>
        <a className="tekla-social-link" href={telegramUrl} target="_blank" rel="noreferrer">
          <Send size={17} /><span>Telegram <small>@uaungmyatkyaw</small></span><ArrowUpRight size={15} />
        </a>
        <a className="tekla-social-link" href={teklaChannelUrl} target="_blank" rel="noreferrer">
          <Youtube size={17} /><span>YouTube <small>@aungmyatkyawlesson</small></span><ArrowUpRight size={15} />
        </a>
      </div>
    </aside>
  );
}

export function Tekla2020TrainingSeries() {
  const { language } = useLanguage();
  const isMyanmar = language === "my";

  return (
    <>
      <PageMeta
        title="Tekla Structures 2020 Training Course — 30+ Lessons — Effective Engineering Group"
        description="Aung Myat Kyaw's Tekla Structures 2020 step-by-step training course, with the playlist embed and its first two published lessons."
      />
      <PageHeading
        eyebrow={isMyanmar ? "TEKLA STRUCTURES 2020 / အဆင့်လိုက်သင်တန်း" : "TEKLA STRUCTURES 2020 / STEP-BY-STEP COURSE"}
        title="Tekla Structures 2020"
        accent={isMyanmar ? "အဆင့်လိုက် အတူလေ့လာပါ။" : "Learn step by step."}
        description={isMyanmar
          ? "Aung Myat Kyaw ၏ Tekla Structures 2020 သင်တန်းကို lesson ၃၀ ကျော်အဖြစ် စီစဉ်ထားပါသည်။ ယခုအချိန်တွင် ပထမသင်ခန်းစာ ၂ ခုကို ကြည့်ရှုနိုင်ပါသည်။"
          : "A 30+ lesson Tekla Structures 2020 course by Aung Myat Kyaw. The playlist currently has its first two lessons published."}
      />

      <section className="shell tekla-series-overview">
        <div className="tekla-series-main">
          <div className="tutorial-section-label"><PlayCircle size={18} /><span>{isMyanmar ? "TEKLA 2020 / သင်ခန်းစာ ၃၀ ကျော်" : `TEKLA 2020 / ${tekla2020CourseLessonCountLabel.toUpperCase()} COURSE`}</span></div>
          <h2>{isMyanmar ? "သင်ခန်းစာအစဉ်အတိုင်း လေ့လာပါ။" : "Follow the course in order."}</h2>
          <p className="tekla-series-intro">
            {isMyanmar
              ? "ဤ course သည် Tekla Structures 2020 ကို အဆင့်လိုက် လေ့လာရန် ရည်ရွယ်ထားပြီး playlist တွင် ပထမသင်ခန်းစာ ၂ ခုကို လက်ရှိကြည့်ရှုနိုင်ပါသည်။ lesson အသစ်များ ထပ်မံထည့်သွင်းလာသည်နှင့် playlist ကို ဆက်လက်ကြည့်ရှုနိုင်ပါသည်။"
              : "This course is planned as a 30+ lesson learning path for Tekla Structures 2020. The playlist currently contains the first two published lessons; follow the playlist as additional lessons are added."}
          </p>
          <div className="office-player tekla-playlist-player">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(tekla2020PlaylistId)}&rel=0&modestbranding=1&playsinline=1`}
              title="Tekla Structures 2020 Training Course — 30+ lessons"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="tekla-lesson-list-heading">
            <span className="overline">{isMyanmar ? "လက်ရှိရရှိနိုင်သော သင်ခန်းစာများ" : `PUBLISHED LESSONS / ${tekla2020PublishedLessonCount} AVAILABLE`}</span>
            <a href={tekla2020PlaylistUrl} target="_blank" rel="noreferrer">{isMyanmar ? "YouTube Playlist ဖွင့်ရန်" : "Open the full playlist"} <ArrowUpRight size={15} /></a>
          </div>
          <ol className="tekla-lesson-list">
            {tekla2020Lessons.map((lesson, index) => (
              <li key={lesson.slug}>
                <Link href={`${tekla2020SeriesPath}/${lesson.slug}`} className="tekla-lesson-list-link">
                  <span className="tekla-lesson-number">{lesson.number}</span>
                  <span className="tekla-lesson-copy">
                    <strong>{lesson.title}</strong>
                    <small>{lesson.duration} · {lesson.summaryMm}</small>
                    {index >= tekla2020PublishedLessonCount && <small className="tekla-lesson-coming-soon">Coming Soon</small>}
                  </span>
                  <ArrowRight size={17} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div className="tekla-series-aside">
          <aside className="tekla-version-note">
            <span className="overline">{isMyanmar ? "COURSE VERSION" : "COURSE VERSION"}</span>
            <p>{isMyanmar ? "ဤအစီအစဉ်သည် Tekla Structures 2020 အတွက်ဖြစ်သည်။ ယခင် 2016 သင်ခန်းစာများကို သီးခြား archive အဖြစ် သိမ်းဆည်းထားပါသည်။" : "This course covers Tekla Structures 2020. The earlier Tekla 2016 recordings remain available in a separate archive."}</p>
          </aside>
          <Tekla2020RelatedLinks />
        </div>
      </section>

      <section className="shell tekla-series-source">
        <span className="overline">{isMyanmar ? "မူရင်းဗီဒီယိုရင်းမြစ်" : "ORIGINAL VIDEO SOURCE"}</span>
        <p>{isMyanmar ? "Playlist၊ သင်ခန်းစာခေါင်းစဉ်များနှင့် video များကို Aung Myat Kyaw ၏ public YouTube playlist မှ ရယူထားပါသည်။" : "Playlist details, lesson titles, durations, and video links follow Aung Myat Kyaw's public YouTube playlist."}</p>
        <a href={teklaChannelUrl} target="_blank" rel="noreferrer" className="text-link">{isMyanmar ? "YouTube Channel ကို ကြည့်ရန်" : "Visit the YouTube channel"} <ArrowUpRight size={17} /></a>
      </section>
    </>
  );
}

export function Tekla2020LessonPage() {
  const { language } = useLanguage();
  const [match, params] = useRoute(`${tekla2020SeriesPath}/:lessonSlug`);
  const lessonIndex = tekla2020Lessons.findIndex(item => item.slug === params?.lessonSlug);
  const lesson = lessonIndex >= 0 ? tekla2020Lessons[lessonIndex] : undefined;
  if (!match || !lesson) return <NotFound />;

  const previous = tekla2020Lessons[lessonIndex - 1];
  const next = tekla2020Lessons[lessonIndex + 1];
  const isMyanmar = language === "my";
  const isComingSoon = lessonIndex >= tekla2020PublishedLessonCount;

  return (
    <>
      <PageMeta
        title={`${lesson.title} — Tekla Structures 2020 Training — Effective Engineering Group`}
        description={lesson.summaryMm}
      />
      <section className="tutorial-course-hero shell tekla-lesson-hero">
        <div className="tutorial-breadcrumb">
          <Link href="/training">{isMyanmar ? "သင်တန်းများ" : "Training"}</Link>
          <span>/</span>
          <Link href={tekla2020SeriesPath}>{isMyanmar ? "Tekla 2020 Course" : "Tekla 2020 course"}</Link>
          <span>/</span>
          <span>{lesson.number}</span>
        </div>
        <div className="tutorial-course-hero-grid">
          <div>
            <div className="eyebrow"><span />TEKLA STRUCTURES 2020 / LESSON {lesson.number}{isComingSoon ? " / COMING SOON" : ""}</div>
            <h1>{lesson.title}<br /><em>{isMyanmar ? "အဆင့်လိုက်သင်တန်း" : "Step-by-Step Training"}</em></h1>
            <p className="tutorial-course-lede" lang="my">{lesson.summaryMm}</p>
            <div className="tutorial-course-meta">
              <span>{isComingSoon ? "Coming Soon" : isMyanmar ? "အခမဲ့" : "Free"}</span>
              <span>{isMyanmar ? `သင်ခန်းစာ ${lesson.number} / ၃၀ ကျော်` : `Lesson ${lesson.number} / 30+`}</span>
              <span>{lesson.duration}</span>
            </div>
          </div>
          <div className="tutorial-course-emblem"><span>{lesson.number}</span><small>EEG<br />TEKLA<br />2020</small></div>
        </div>
      </section>

      <section className="shell tekla-watch-layout">
        <div className="tekla-watch-main">
          <div className="office-player tekla-video-player">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(lesson.videoId)}?rel=0&modestbranding=1&playsinline=1`}
              title={`${lesson.title} — Aung Myat Kyaw`}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="tekla-summary-panel">
            <span className="overline">{isMyanmar ? "သင်ခန်းစာ အကျဉ်းချုပ်" : "LESSON SUMMARY / BURMESE"}</span>
            <p lang="my">{lesson.summaryMm}</p>
            <a href={`https://www.youtube.com/watch?v=${lesson.videoId}`} target="_blank" rel="noreferrer" className="text-link">{isMyanmar ? "YouTube တွင် ဖွင့်ရန်" : "Open this video on YouTube"} <ArrowUpRight size={16} /></a>
          </div>
          <nav className="tekla-lesson-navigation" aria-label={isMyanmar ? "ယခင်နှင့် နောက်သင်ခန်းစာ" : "Previous and next lesson"}>
            {previous ? (
              <Link href={`${tekla2020SeriesPath}/${previous.slug}`} className="tekla-lesson-nav-link tekla-previous-link">
                <ArrowLeft size={17} /><span><small>{isMyanmar ? "ယခင်သင်ခန်းစာ" : "PREVIOUS LESSON"}</small><strong>{previous.number}. {previous.title}</strong></span>
              </Link>
            ) : <span className="tekla-lesson-nav-placeholder" />}
            {next ? (
              <Link href={`${tekla2020SeriesPath}/${next.slug}`} className="tekla-lesson-nav-link tekla-next-link">
                <span><small>{isMyanmar ? "နောက်သင်ခန်းစာ" : "NEXT LESSON"}</small><strong>{next.number}. {next.title}</strong></span><ArrowRight size={17} />
              </Link>
            ) : <Link href={tekla2020SeriesPath} className="tekla-lesson-nav-link tekla-next-link"><span><small>{isMyanmar ? "COURSE သို့ ပြန်ရန်" : "COURSE OVERVIEW"}</small><strong>{isMyanmar ? "သင်ခန်းစာများ" : "All published lessons"}</strong></span><ArrowRight size={17} /></Link>}
          </nav>
        </div>
        <div className="tekla-watch-aside">
          <aside className="tekla-version-note">
            <span className="overline">TEKLA STRUCTURES 2020</span>
            <p>{isMyanmar ? "ဤသင်ခန်းစာသည် Tekla Structures 2020 course ၏ အစိတ်အပိုင်းဖြစ်သည်။ သင်ခန်းစာအသစ်များကို playlist တွင် ဆက်လက်ထည့်သွင်းသွားမည်ဖြစ်သည်။" : "Part of the Tekla Structures 2020 course. New lessons will be added to the playlist as they are published."}</p>
          </aside>
          <Tekla2020RelatedLinks />
        </div>
      </section>
    </>
  );
}
