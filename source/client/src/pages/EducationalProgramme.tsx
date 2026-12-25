import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Download,
  FileText,
  Mail,
  MessageCircle,
} from "lucide-react";
import { PageHeading, PageMeta, ProjectCTA } from "@/components/site/Layout";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const courseDetails = [
  ["သင်တန်းကာလ", "၁ လ"],
  ["စတင်မည့်ရက်", "၂၀၂၇ ခုနှစ်၊ ဇန်နဝါရီလ ၉ ရက်၊ စနေနေ့"],
  ["သင်တန်းချိန်", "စနေနှင့် တနင်္ဂနွေ ညပိုင်း"],
  ["သင်တန်းပုံစံ", "Zoom မှ တိုက်ရိုက်သင်ကြားခြင်း"],
  ["သင်တန်းအဆင့်", "စတင်လေ့လာသူများအတွက် အခြေခံသင်တန်း"],
  ["အနည်းဆုံးလိုအပ်ချက်", "Microsoft Windows ကို အခြေခံအသုံးပြုနိုင်ရပါမယ်"],
  ["သင်တန်းကြေး", "အခမဲ့"],
  ["လေ့ကျင့်ရေးပစ္စည်းကြေး", "၁၀,၀၀၀ ကျပ်"],
];

const learningOutcomes = [
  "AutoCAD ကို စတင်အသုံးပြုပုံနှင့် drawing setup အခြေခံများ",
  "ပုံရေးဆွဲခြင်း၊ ပြင်ဆင်ခြင်းနှင့် drawing workflow",
  "အတိုင်းအတာနှင့် မှတ်ချက်များ ထည့်သွင်းခြင်း",
  "အချိုးအစားမှန်ကန်စွာ PDF ထုတ်ခြင်း",
  "လေ့ကျင့်ခန်းဖိုင်များဖြင့် အခြေခံမှ လက်တွေ့လေ့ကျင့်ခြင်း",
];

const programmeSlides = Array.from({ length: 9 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    src: `/images/education/autocad-foundations/${number}_AutoCAD_Foundations_Carousel.png`,
    alt: `AutoCAD Foundations educational programme slide ${number} of 09`,
  };
});

function EducationProgrammeGallery() {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api) return;
    const updateSelected = () => setSelectedIndex(api.selectedScrollSnap());
    updateSelected();
    api.on("select", updateSelected);
    return () => {
      api.off("select", updateSelected);
    };
  }, [api]);

  return (
    <section className="education-gallery" aria-labelledby="education-gallery-title">
      <div className="education-gallery-heading">
        <div>
          <div className="education-panel-label"><span />COURSE PREVIEW</div>
          <h2 id="education-gallery-title">AutoCAD Foundations<br /><em>Swipe to explore.</em></h2>
        </div>
        <p>သင်တန်းအကြောင်းအရာနှင့် အချက်အလက်များကို ပုံများမှတစ်ဆင့် လေ့လာနိုင်ပါတယ်။ Mobile မှာ swipe လုပ်ပြီး Desktop မှာ arrow များဖြင့် ပြောင်းကြည့်နိုင်ပါတယ်။</p>
      </div>
      <Carousel
        className="education-gallery-carousel"
        setApi={setApi}
        opts={{ align: "center", loop: true }}
      >
        <CarouselContent className="education-gallery-content">
          {programmeSlides.map((slide, index) => (
            <CarouselItem className="education-gallery-item" key={slide.src}>
              <figure>
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <figcaption>SLIDE {String(index + 1).padStart(2, "0")} / 09</figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="education-gallery-previous" aria-label="Previous course slide" />
        <CarouselNext className="education-gallery-next" aria-label="Next course slide" />
      </Carousel>
      <div className="education-gallery-dots" aria-label="Choose a course slide">
        {programmeSlides.map((slide, index) => (
          <button
            type="button"
            key={slide.src}
            className={index === selectedIndex ? "is-selected" : ""}
            onClick={() => api?.scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === selectedIndex ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}

export default function EducationalProgramme() {
  return (
    <>
      <PageMeta
        title="Educational Programme — Effective Engineering Group"
        description="Join the AutoCAD Foundations educational programme from Effective Engineering Group. Learn from the first line to a finished drawing through live Zoom training."
      />
      <PageHeading
        eyebrow="EDUCATIONAL PROGRAMME"
        title="Educational Programme."
        accent="Learn by doing."
        description="လက်တွေ့လေ့ကျင့်ပြီး Engineering, CAD နှင့် digital delivery အခြေခံများကို တစ်ဆင့်ချင်း လေ့လာနိုင်မည့် သင်တန်းအစီအစဉ်များ။"
      />

      <section className="shell education-programme-section">
        <div className="education-programme-intro">
          <div>
            <div className="eyebrow"><span />JANUARY 2027 / AUTOCADE FOUNDATIONS</div>
            <h2>AutoCAD Foundations:<br /><em>From First Line to Finished Drawing</em></h2>
          </div>
          <p>
            AutoCAD ကို အခြေခံမှစတင်လေ့လာပြီး ကိုယ်တိုင်ပုံရေးဆွဲနိုင်သည်အထိ သင်ယူလိုသူများအတွက် ဖွင့်လှစ်မည့် အခြေခံသင်တန်းဖြစ်ပါတယ်။ သင်တန်းမှာ AutoCAD စတင်အသုံးပြုပုံ၊ ပုံရေးဆွဲပုံ၊ ပြင်ဆင်ပုံ၊ အတိုင်းအတာနှင့် မှတ်ချက်များ ထည့်သွင်းပုံ၊ အချိုးအစားမှန်ကန်စွာ PDF ထုတ်ပုံတို့ကို လက်တွေ့လေ့ကျင့်သင်ယူနိုင်မှာပါ။
          </p>
        </div>

        <div className="education-programme-grid">
          <div className="education-main-column">
            <section className="education-panel">
              <div className="education-panel-label"><span />သင်တန်းအချက်အလက်</div>
              <div className="education-details-grid">
                {courseDetails.map(([label, value]) => (
                  <div className="education-detail" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="education-panel education-outcomes">
              <div className="education-panel-label"><span />သင်ယူရမည့်အကြောင်းအရာများ</div>
              <ul>
                {learningOutcomes.map(outcome => (
                  <li key={outcome}><Check size={16} />{outcome}</li>
                ))}
              </ul>
            </section>

            <section className="education-panel education-materials">
              <div className="education-panel-label"><span />လေ့ကျင့်ရေးပစ္စည်းကြေး</div>
              <h2>သင်တန်းကြေး အခမဲ့ဖြစ်ပါတယ်။</h2>
              <p>
                လေ့ကျင့်ခန်းဖိုင်များ၊ လေ့လာဖတ်ရှုရန် PDF eBook နှင့် သင်တန်းတင်ဆက်မှု PowerPoint ဖိုင်များအတွက်သာ ၁၀,၀၀၀ ကျပ် ပေးသွင်းရပါမယ်။ သင်တန်းမစမီ ၅ ရက်အတွင်း ပေးသွင်းပြီး ငွေလွှဲအထောက်အထားပုံကို ဆက်သွယ်ပေးပို့နိုင်ပါတယ်။
              </p>
            </section>
          </div>

          <aside className="education-side-column">
            <section className="education-download-card">
              <FileText size={25} />
              <span className="overline">REGISTRATION DOCUMENT</span>
              <h2>Student Registration Form PDF</h2>
              <p>
                Student Registration Form PDF ကို download လုပ်ပြီး လိုအပ်သောအချက်အလက်များ ဖြည့်စွက်ကာ သတ်မှတ်ထားသော email သို့ ပေးပို့နိုင်ပါတယ်။
              </p>
              <a
                className="button button-copper education-pdf-download"
                href="/education/student-registration-form.pdf"
                download
              >
                Download Registration Form <Download size={16} />
              </a>
            </section>

            <section className="education-side-panel">
              <div className="education-panel-label"><span />ငွေပေးချေရန်အကောင့်များ</div>
              <div className="education-payment-item">
                <strong>KBZPay / AYA Pay</strong>
                <span>အကောင့်အမည် — Aung Myat Kyaw</span>
                <span>ဖုန်းနံပါတ် — 09421017201</span>
              </div>
              <div className="education-payment-item">
                <strong>Wave Money</strong>
                <span>အကောင့်အမည် — Thin Thin Khaing</span>
                <span>ဖုန်းနံပါတ် — 09799959841</span>
              </div>
            </section>

            <section className="education-side-panel">
              <div className="education-panel-label"><span />စာရင်းသွင်းရန်</div>
              <p>
                Form ကို ဖြည့်စွက်ပြီး အောက်ပါ email တစ်ခုခုကို ပေးပို့နိုင်ပါတယ်။ သင်တန်းတက်ရောက်မည့် ဦးရေကို ကန့်သတ်ထားပါတယ်။
              </p>
              <a className="education-contact-link" href="mailto:aung.myatkyaw@effectivegroup.org">
                <Mail size={16} />aung.myatkyaw@effectivegroup.org<ArrowUpRight size={15} />
              </a>
              <a className="education-contact-link" href="mailto:aungmyatkyaw@gmail.com">
                <Mail size={16} />aungmyatkyaw@gmail.com<ArrowUpRight size={15} />
              </a>
            </section>
          </aside>
        </div>

        <EducationProgrammeGallery />

        <section className="education-contact-strip">
          <div>
            <div className="education-panel-label"><span />အသေးစိတ်မေးမြန်းရန်</div>
            <h2>သင်တန်းအကြောင်း ဆက်သွယ်မေးမြန်းနိုင်ပါတယ်။</h2>
          </div>
          <div className="education-social-links">
            <a href="https://t.me/uaungmyatkyaw" target="_blank" rel="noreferrer"><MessageCircle size={16} />Telegram</a>
            <a href="https://www.facebook.com/Effective.Engineering.Design" target="_blank" rel="noreferrer"><ArrowUpRight size={16} />Facebook Messenger</a>
            <span><MessageCircle size={16} />Viber / WhatsApp — 09421017201</span>
          </div>
        </section>
      </section>
      <ProjectCTA />
    </>
  );
}
