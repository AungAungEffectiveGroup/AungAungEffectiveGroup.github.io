import { ArrowRight, ArrowUpRight, BookOpen, PlayCircle } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, PageMeta } from "@/components/site/Layout";
import PartnerSponsors from "@/components/site/PartnerSponsors";
import { useLanguage } from "@/contexts/LanguageContext";
import { teklaSeriesPath } from "@/data/teklaTraining";
import { tekla2020PublishedLessonCount, tekla2020SeriesPath } from "@/data/tekla2020Training";

export default function Training() {
  const { language } = useLanguage();
  const isMyanmar = language === "my";

  return (
    <>
      <PageMeta
        title="Training & Knowledge Sharing — Effective Engineering Group"
        description="Explore practical engineering and software training from Aung Myat Kyaw, including a 30+ lesson Tekla Structures 2020 course and a Tekla 2016 archive."
      />
      <PageHeading
        eyebrow={isMyanmar ? "သင်တန်းများနှင့် Knowledge Sharing" : "TRAINING / KNOWLEDGE SHARING"}
        title={isMyanmar ? "လက်တွေ့လေ့လာပါ။" : "Learn by doing."}
        accent={isMyanmar ? "အသိပညာကို အဆင့်လိုက်မျှဝေပါ။" : "Practical knowledge, shared."}
        description={isMyanmar
          ? "Engineering, CAD နှင့် digital tools များကို လက်တွေ့နမူနာများနှင့် အဆင့်လိုက် လေ့လာနိုင်မည့် သင်တန်းများနှင့် video lessons များ။"
          : "Follow practical engineering and software learning paths—from recorded video lessons to live educational programmes."}
      />

      <section className="shell training-intro">
        <div>
          <span className="overline">{isMyanmar ? "လေ့လာရေးလမ်းကြောင်း" : "A PRACTICAL LEARNING LIBRARY"}</span>
          <h2>
            {isMyanmar ? "အခြေခံမှ စတင်ပါ။" : "Start with the basics."}
            <br />
            <em>{isMyanmar ? "ကိုယ်တိုင်ဆက်လက်တည်ဆောက်ပါ။" : "Build the skill step by step."}</em>
          </h2>
          <p>
            {isMyanmar
              ? "သင်ခန်းစာတစ်ခုချင်းစီကို အစဉ်လိုက်ကြည့်ရှုပြီး သက်ဆိုင်ရာ eBooks၊ လေ့လာရေးအရင်းအမြစ်များနှင့် ချိတ်ဆက်လေ့လာနိုင်ပါသည်။"
              : "Move through each lesson in sequence, then continue with related eBooks and learning resources from the library."}
          </p>
        </div>
        <div className="training-intro-stat">
          <span>30+</span>
          <p>{isMyanmar ? "Tekla Structures 2020 သင်တန်းသင်ခန်းစာများ" : "planned Tekla Structures 2020 course lessons"}</p>
          <small>{isMyanmar ? `လက်ရှိရရှိနိုင်သည်မှာ ${tekla2020PublishedLessonCount} ခု` : `${tekla2020PublishedLessonCount} lessons currently published`}</small>
        </div>
      </section>

      <section className="shell training-programme-grid" aria-label={isMyanmar ? "သင်တန်းအစီအစဉ်များ" : "Training programmes"}>
        <article className="training-programme-card training-programme-featured">
          <div className="training-programme-top">
            <span className="training-number">01</span>
            <span className="training-tag">{isMyanmar ? "အခမဲ့ · ကိုယ်တိုင်လေ့လာရန်" : "FREE / SELF-PACED"}</span>
          </div>
          <div className="training-programme-mark"><PlayCircle size={34} strokeWidth={1.2} /></div>
          <span className="tutorial-card-category">TEKLA STRUCTURES 2020 / TRAINING COURSE</span>
          <h2>{isMyanmar ? "Tekla Structures 2020 သင်တန်း" : "Tekla Structures 2020 Training Course"}</h2>
          <p>
            {isMyanmar
              ? `သင်ခန်းစာ ၃၀ ကျော်ပါဝင်မည့် အဆင့်လိုက် course ဖြစ်ပါသည်။ လက်ရှိ playlist တွင် ပထမသင်ခန်းစာ ${tekla2020PublishedLessonCount} ခု ရရှိနိုင်ပါသည်။`
              : `A step-by-step course planned for 30+ lessons. The playlist currently has its first ${tekla2020PublishedLessonCount} lessons available.`}
          </p>
          <div className="training-programme-meta">
            <span>{isMyanmar ? "သင်ခန်းစာ ၃၀ ကျော်" : "30+ lessons"}</span>
            <span>{isMyanmar ? `${tekla2020PublishedLessonCount} ခု ထုတ်ဝေပြီး` : `${tekla2020PublishedLessonCount} published`}</span>
          </div>
          <Link href={tekla2020SeriesPath} className="text-link">
            {isMyanmar ? "2020 သင်တန်းကို လေ့လာရန်" : "Explore the 2020 course"} <ArrowUpRight size={17} />
          </Link>
        </article>

        <article className="training-programme-card">
          <div className="training-programme-top">
            <span className="training-number">02</span>
            <span className="training-tag">{isMyanmar ? "တိုက်ရိုက်သင်တန်း" : "LIVE PROGRAMME"}</span>
          </div>
          <div className="training-programme-mark"><BookOpen size={34} strokeWidth={1.2} /></div>
          <span className="tutorial-card-category">AUTOCAD / FOUNDATIONS</span>
          <h2>AutoCAD Foundations</h2>
          <p>
            {isMyanmar
              ? "AutoCAD ကို အခြေခံမှစတင်လေ့လာပြီး drawing ရေးဆွဲခြင်း၊ ပြင်ဆင်ခြင်း၊ dimension ထည့်ခြင်းနှင့် PDF ထုတ်ခြင်းအထိ လက်တွေ့သင်ယူနိုင်မည့် အစီအစဉ်။"
              : "A live beginner programme that moves from basic setup and drawing through editing, dimensions, annotation, and PDF output."}
          </p>
          <div className="training-programme-meta">
            <span>{isMyanmar ? "၂၀၂၇ ဇန်နဝါရီ" : "January 2027"}</span>
            <span>Online / Zoom</span>
          </div>
          <Link href="/educational-programme" className="text-link">
            {isMyanmar ? "သင်တန်းအသေးစိတ်" : "View programme details"} <ArrowUpRight size={17} />
          </Link>
        </article>
      </section>

      <section className="shell training-archive-callout">
        <div>
          <span className="overline">{isMyanmar ? "TEKLA STRUCTURES 2016 / ARCHIVE" : "TEKLA STRUCTURES 2016 / ARCHIVE"}</span>
          <h2>{isMyanmar ? "ယခင် 2016 သင်ခန်းစာများ" : "Earlier Tekla 2016 lessons."}</h2>
          <p>
            {isMyanmar
              ? "Tekla Structures 2016–2017 ခေတ်က မှတ်တမ်းတင်ထားသော သင်ခန်းစာ ၇ ခုကို သီးခြား archive အဖြစ် သိမ်းဆည်းထားပါသည်။"
              : "The original seven recordings from the Tekla Structures 2016–2017 era remain available as a separate archive."}
          </p>
        </div>
        <Link href={teklaSeriesPath} className="button button-outline">
          {isMyanmar ? "2016 Archive ကို ကြည့်ရန်" : "Explore the Tekla 2016 archive"} <ArrowRight size={17} />
        </Link>
      </section>

      <section className="shell training-library-callout">
        <div>
          <span className="overline">{isMyanmar ? "ဆက်လက်လေ့လာရန်" : "KEEP LEARNING"}</span>
          <h2>{isMyanmar ? "သင်တန်းနှင့် eBook များကို ချိတ်ဆက်ပါ။" : "Connect lessons with references."}</h2>
          <p>
            {isMyanmar
              ? "AutoCAD၊ Tekla Structures နှင့် အခြား engineering learning materials များကို စာအုပ်စာရင်းတွင် လေ့လာနိုင်ပါသည်။"
              : "Browse related CAD, Tekla Structures, and engineering references in the eBook catalogue."}
          </p>
        </div>
        <Link href="/books" className="button button-outline">
          {isMyanmar ? "eBook စာအုပ်များ" : "Explore eBooks"} <ArrowRight size={17} />
        </Link>
      </section>
      <PartnerSponsors className="training-partner-sponsors" />
    </>
  );
}
