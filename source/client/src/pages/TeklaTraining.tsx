import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, PlayCircle, Send, Youtube } from "lucide-react";
import { Link, useRoute } from "wouter";
import NotFound from "@/pages/NotFound";
import { PageHeading, PageMeta } from "@/components/site/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  teklaLessons,
  teklaPlaylistId,
  teklaPlaylistUrl,
  teklaSeriesPath,
  teklaChannelUrl,
  teklaBookLinks,
  telegramUrl,
} from "@/data/teklaTraining";

function VersionNote() {
  const { language } = useLanguage();
  return (
    <aside className="tekla-version-note">
      <span className="overline">{language === "my" ? "TEKLA 2016 / ARCHIVE" : "TEKLA 2016 / ARCHIVE"}</span>
      <p>
        {language === "my"
          ? "ဤသင်ခန်းစာများသည် Tekla Structures 2016–2017 ခေတ်က မှတ်တမ်းတင်ထားခြင်းဖြစ်သည်။ လက်ရှိ version များတွင် menu နှင့် workflow အချို့ ကွဲပြားနိုင်ပါသည်။"
          : "This separate archive preserves recordings from the Tekla Structures 2016–2017 era. Menus and workflows may differ in current software versions."}
      </p>
    </aside>
  );
}

function RelatedLinks() {
  const { language } = useLanguage();
  return (
    <aside className="tekla-related-links">
      <div className="tutorial-side-panel">
        <span className="tutorial-section-label"><BookOpen size={17} /><span>{language === "my" ? "ဆက်စပ် eBook များ" : "RELATED EBOOKS"}</span></span>
        <p>{language === "my" ? "Tekla Structures ဆိုင်ရာ လမ်းညွှန်စာအုပ်များကို စာအုပ်စာရင်းတွင် ကြည့်ရှုနိုင်ပါသည်။" : "Browse the related Tekla Structures guides in the eBook catalogue."}</p>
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
        <p>{language === "my" ? "မေးခွန်းများနှင့် နောက်ထပ် knowledge-sharing အစီအစဉ်များအတွက် Telegram တွင် ဆက်သွယ်နိုင်ပါသည်။" : "Follow the channel or message Aung Myat Kyaw on Telegram about this learning series."}</p>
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

export function TeklaTrainingSeries() {
  const { language } = useLanguage();
  const isMyanmar = language === "my";

  return (
    <>
      <PageMeta
        title="Tekla Structures 2016 Archive — Effective Engineering Group"
        description="Browse the archived seven-lesson Tekla Structures 2016–2017 knowledge-sharing series by Aung Myat Kyaw, with Burmese summaries, related eBooks, and Telegram links."
      />
      <PageHeading
        eyebrow={isMyanmar ? "TEKLA STRUCTURES 2016 / ARCHIVE" : "TEKLA STRUCTURES 2016 / ARCHIVE"}
        title="Tekla Structures 2016"
        accent={isMyanmar ? "သိမ်းဆည်းထားသော သင်ခန်းစာများ။" : "Archived lessons."}
        description={isMyanmar
          ? "Tekla Structures 2016–2017 ခေတ်က Aung Myat Kyaw ၏ မှတ်တမ်းတင်ထားသော သင်ခန်းစာ ၇ ခုကို သီးခြား archive အဖြစ် လေ့လာပါ။"
          : "A separate archive of seven recordings from Aung Myat Kyaw's Tekla Structures 2016–2017 training, with Burmese summaries and direct lesson links."}
      />

      <section className="shell tekla-series-overview">
        <div className="tekla-series-main">
          <div className="tutorial-section-label"><PlayCircle size={18} /><span>{isMyanmar ? "2016 ARCHIVE / သင်ခန်းစာ ၇ ခု" : "2016 ARCHIVE / 7 RECORDED LESSONS"}</span></div>
          <h2>{isMyanmar ? "မူရင်းအစီအစဉ်အတိုင်း ကြည့်ရှုပါ။" : "Original Tekla 2016 learning path."}</h2>
          <p className="tekla-series-intro">
            {isMyanmar
              ? "တပ်ဆင်ခြင်းနှင့် software မိတ်ဆက်မှုမှ စတင်ကာ ပထမဆုံး model အဆင့်များနှင့် modelling အခြေခံစည်းမျဉ်းများအထိ သင်ခန်းစာများကို အစဉ်လိုက် ကြည့်ရှုနိုင်ပါသည်။"
              : "These earlier recordings cover installation, software context, first steps, and foundational modelling rules. The original public playlist order is preserved as an archive."}
          </p>
          <div className="office-player tekla-playlist-player">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(teklaPlaylistId)}&rel=0&modestbranding=1&playsinline=1`}
              title="Tekla Structures 2016 Archive playlist"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="tekla-lesson-list-heading">
            <span className="overline">{isMyanmar ? "သင်ခန်းစာ အစဉ်" : "LESSON ORDER"}</span>
            <a href={teklaPlaylistUrl} target="_blank" rel="noreferrer">{isMyanmar ? "YouTube Playlist ဖွင့်ရန်" : "Open the full playlist"} <ArrowUpRight size={15} /></a>
          </div>
          <ol className="tekla-lesson-list">
            {teklaLessons.map(lesson => (
              <li key={lesson.slug}>
                <Link href={`${teklaSeriesPath}/${lesson.slug}`} className="tekla-lesson-list-link">
                  <span className="tekla-lesson-number">{lesson.number}</span>
                  <span className="tekla-lesson-copy">
                    <strong>{lesson.title}</strong>
                    <small>{lesson.duration} · {lesson.summaryMm}</small>
                  </span>
                  <ArrowRight size={17} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div className="tekla-series-aside">
          <VersionNote />
          <RelatedLinks />
        </div>
      </section>

      <section className="shell tekla-series-source">
        <span className="overline">{isMyanmar ? "မူရင်းဗီဒီယိုများ" : "ORIGINAL VIDEO SOURCE"}</span>
        <p>{isMyanmar ? "သင်ခန်းစာအစီအစဉ်နှင့် video များကို Aung Myat Kyaw ၏ public YouTube playlist မှ ရယူထားပါသည်။" : "Lesson order, titles, durations, and video links follow Aung Myat Kyaw's public YouTube playlist."}</p>
        <a href={teklaChannelUrl} target="_blank" rel="noreferrer" className="text-link">{isMyanmar ? "YouTube Channel ကို ကြည့်ရန်" : "Visit the YouTube channel"} <ArrowUpRight size={17} /></a>
      </section>
    </>
  );
}

export function TeklaLessonPage() {
  const { language } = useLanguage();
  const [match, params] = useRoute(`${teklaSeriesPath}/:lessonSlug`);
  const lessonIndex = teklaLessons.findIndex(item => item.slug === params?.lessonSlug);
  const lesson = lessonIndex >= 0 ? teklaLessons[lessonIndex] : undefined;
  if (!match || !lesson) return <NotFound />;

  const previous = teklaLessons[lessonIndex - 1];
  const next = teklaLessons[lessonIndex + 1];
  const isMyanmar = language === "my";

  return (
    <>
      <PageMeta
        title={`${lesson.title} — Tekla Structures Training — Effective Engineering Group`}
        description={lesson.summaryMm}
      />
      <section className="tutorial-course-hero shell tekla-lesson-hero">
        <div className="tutorial-breadcrumb">
          <Link href="/training">{isMyanmar ? "သင်တန်းများ" : "Training"}</Link>
          <span>/</span>
          <Link href={teklaSeriesPath}>{isMyanmar ? "Tekla အစီအစဉ်" : "Tekla series"}</Link>
          <span>/</span>
          <span>{lesson.number}</span>
        </div>
        <div className="tutorial-course-hero-grid">
          <div>
            <div className="eyebrow"><span />TEKLA STRUCTURES 2016 / ARCHIVE LESSON {lesson.number}</div>
            <h1>{lesson.title}<br /><em>{isMyanmar ? "2016 Archive" : "Tekla 2016 archive"}</em></h1>
            <p className="tutorial-course-lede">{lesson.summaryMm}</p>
            <div className="tutorial-course-meta">
              <span>{isMyanmar ? "အခမဲ့" : "Free"}</span>
              <span>{isMyanmar ? `2016 Archive / သင်ခန်းစာ ${lesson.number} / ${teklaLessons.length}` : `2016 archive / Lesson ${lesson.number} of ${teklaLessons.length}`}</span>
              <span>{lesson.duration}</span>
            </div>
          </div>
          <div className="tutorial-course-emblem"><span>{lesson.number}</span><small>EEG<br />TEKLA<br />LESSON</small></div>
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
              <Link href={`${teklaSeriesPath}/${previous.slug}`} className="tekla-lesson-nav-link tekla-previous-link">
                <ArrowLeft size={17} /><span><small>{isMyanmar ? "ယခင်သင်ခန်းစာ" : "PREVIOUS LESSON"}</small><strong>{previous.number}. {previous.title}</strong></span>
              </Link>
            ) : <span className="tekla-lesson-nav-placeholder" />}
            {next ? (
              <Link href={`${teklaSeriesPath}/${next.slug}`} className="tekla-lesson-nav-link tekla-next-link">
                <span><small>{isMyanmar ? "နောက်သင်ခန်းစာ" : "NEXT LESSON"}</small><strong>{next.number}. {next.title}</strong></span><ArrowRight size={17} />
              </Link>
            ) : <Link href={teklaSeriesPath} className="tekla-lesson-nav-link tekla-next-link"><span><small>{isMyanmar ? "အစီအစဉ်သို့ ပြန်ရန်" : "SERIES OVERVIEW"}</small><strong>{isMyanmar ? "သင်ခန်းစာအားလုံး" : "All lessons"}</strong></span><ArrowRight size={17} /></Link>}
          </nav>
        </div>
        <div className="tekla-watch-aside">
          <VersionNote />
          <RelatedLinks />
        </div>
      </section>
    </>
  );
}
