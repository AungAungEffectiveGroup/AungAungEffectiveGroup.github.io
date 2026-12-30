import { ArrowRight, ArrowUpRight, BookOpen, PlayCircle } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, PageMeta } from "@/components/site/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { teklaLessons, teklaSeriesPath } from "@/data/teklaTraining";

export default function Training() {
  const { language } = useLanguage();
  const isMyanmar = language === "my";

  return (
    <>
      <PageMeta
        title="Training & Knowledge Sharing — Effective Engineering Group"
        description="Explore free, practical engineering and software training from Aung Myat Kyaw, including a seven-lesson Tekla Structures video series."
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
          <span>{String(teklaLessons.length).padStart(2, "0")}</span>
          <p>{isMyanmar ? "Tekla Structures အခမဲ့ recorded lessons" : "free recorded Tekla Structures lessons"}</p>
        </div>
      </section>

      <section className="shell training-programme-grid" aria-label={isMyanmar ? "သင်တန်းအစီအစဉ်များ" : "Training programmes"}>
        <article className="training-programme-card training-programme-featured">
          <div className="training-programme-top">
            <span className="training-number">01</span>
            <span className="training-tag">{isMyanmar ? "အခမဲ့ · ကိုယ်တိုင်လေ့လာရန်" : "FREE / SELF-PACED"}</span>
          </div>
          <div className="training-programme-mark"><PlayCircle size={34} strokeWidth={1.2} /></div>
          <span className="tutorial-card-category">TEKLA STRUCTURES / KNOWLEDGE SHARING</span>
          <h2>{isMyanmar ? "Tekla Structures အခမဲ့ Knowledge Sharing Programme" : "Tekla Structures Free Knowledge Sharing Programme"}</h2>
          <p>
            {isMyanmar
              ? "Tekla Structures တပ်ဆင်ခြင်း၊ အသုံးပြုရသည့်အကြောင်းရင်းများ၊ ပထမဆုံးအဆင့်များနှင့် modelling အခြေခံစည်းမျဉ်းများကို သင်ခန်းစာ ၇ ခုဖြင့် အစဉ်လိုက် လေ့လာပါ။"
              : "Seven ordered recordings cover installation, why Tekla Structures is used, first steps, and foundational modelling rules."}
          </p>
          <div className="training-programme-meta">
            <span>{isMyanmar ? "သင်ခန်းစာ ၇ ခု" : "7 lessons"}</span>
            <span>{isMyanmar ? "YouTube ဗီဒီယိုများ" : "YouTube recordings"}</span>
          </div>
          <Link href={teklaSeriesPath} className="text-link">
            {isMyanmar ? "အစီအစဉ်ကို လေ့လာရန်" : "Explore the series"} <ArrowUpRight size={17} />
          </Link>
        </article>

        <article className="training-programme-card">
          <div className="training-programme-top">
            <span className="training-number">02</span>
            <span className="training-tag">{isMyanmar ? "တိုက်ရိုက်သင်တန်း" : "LIVE PROGRAMME"}</span>
          </div>
          <div className="training-programme-mark"><BookOpen size={34} strokeWidth={1.2} /></div>
          <span className="tutorial-card-category">AUTOCAD / FOUNDATIONS</span>
          <h2>{isMyanmar ? "AutoCAD Foundations" : "AutoCAD Foundations"}</h2>
          <p>
            {isMyanmar
              ? "AutoCAD ကို အခြေခံမှစတင်လေ့လာပြီး drawing ရေးဆွဲခြင်း၊ ပြင်ဆင်ခြင်း၊ dimension ထည့်ခြင်းနှင့် PDF ထုတ်ခြင်းအထိ လက်တွေ့သင်ယူနိုင်မည့် အစီအစဉ်။"
              : "A live beginner programme that moves from basic setup and drawing through editing, dimensions, annotation, and PDF output."}
          </p>
          <div className="training-programme-meta">
            <span>{isMyanmar ? "၂၀၂၇ ဇန်နဝါရီ" : "January 2027"}</span>
            <span>{isMyanmar ? "Online / Zoom" : "Online / Zoom"}</span>
          </div>
          <Link href="/educational-programme" className="text-link">
            {isMyanmar ? "သင်တန်းအသေးစိတ်" : "View programme details"} <ArrowUpRight size={17} />
          </Link>
        </article>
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
    </>
  );
}
