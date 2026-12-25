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
import { activeEducationalProgramme } from "@/data/educationalProgrammes";
import type { EducationalProgramme } from "@/data/educationalProgrammes";

function EducationProgrammeGallery({ programme }: { programme: EducationalProgramme }) {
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
          <div className="education-panel-label"><span />{programme.galleryLabel}</div>
          <h2 id="education-gallery-title">{programme.galleryTitle}<br /><em>{programme.galleryAccent}</em></h2>
        </div>
        <p>{programme.galleryDescription}</p>
      </div>
      <Carousel
        className="education-gallery-carousel"
        setApi={setApi}
        opts={{ align: "center", loop: true }}
      >
        <CarouselContent className="education-gallery-content">
          {programme.slides.map((slide, index) => (
            <CarouselItem className="education-gallery-item" key={slide.src}>
              <figure>
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <figcaption>SLIDE {String(index + 1).padStart(2, "0")} / {String(programme.slides.length).padStart(2, "0")}</figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="education-gallery-previous" aria-label="Previous course slide" />
        <CarouselNext className="education-gallery-next" aria-label="Next course slide" />
      </Carousel>
      <div className="education-gallery-dots" aria-label="Choose a course slide">
        {programme.slides.map((slide, index) => (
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
  const programme = activeEducationalProgramme;

  return (
    <>
      <PageMeta title={programme.metaTitle} description={programme.metaDescription} />
      <PageHeading
        eyebrow="EDUCATIONAL PROGRAMME"
        title="Educational Programme."
        accent="Learn by doing."
        description={programme.pageDescription}
      />

      <section className="shell education-programme-section">
        <div className="education-programme-intro">
          <div>
            <div className="eyebrow"><span />{programme.scheduleLabel}</div>
            <h2>{programme.title}:<br /><em>{programme.accent}</em></h2>
          </div>
          <p>{programme.intro}</p>
        </div>

        <div className="education-programme-grid">
          <div className="education-main-column">
            <section className="education-panel">
              <div className="education-panel-label"><span />သင်တန်းအချက်အလက်</div>
              <div className="education-details-grid">
                {programme.details.map((detail) => (
                  <div className="education-detail" key={detail.label}>
                    <span>{detail.label}</span>
                    <strong>{detail.value}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="education-panel education-outcomes">
              <div className="education-panel-label"><span />သင်ယူရမည့်အကြောင်းအရာများ</div>
              <ul>
                {programme.outcomes.map((outcome) => (
                  <li key={outcome}><Check size={16} />{outcome}</li>
                ))}
              </ul>
            </section>

            <section className="education-panel education-materials">
              <div className="education-panel-label"><span />လေ့ကျင့်ရေးပစ္စည်းကြေး</div>
              <h2>{programme.materialsHeading}</h2>
              <p>{programme.materialsDescription}</p>
            </section>
          </div>

          <aside className="education-side-column">
            <section className="education-download-card">
              <FileText size={25} />
              <span className="overline">REGISTRATION DOCUMENT</span>
              <h2>{programme.registrationTitle}</h2>
              <p>{programme.registrationDescription}</p>
              {programme.registrationPdf && (
                <a
                  className="button button-copper education-pdf-download"
                  href={programme.registrationPdf}
                  download
                >
                  Download Registration Form <Download size={16} />
                </a>
              )}
            </section>

            <section className="education-side-panel">
              <div className="education-panel-label"><span />ငွေပေးချေရန်အကောင့်များ</div>
              {programme.payments.map((payment) => (
                <div className="education-payment-item" key={`${payment.method}-${payment.phone}`}>
                  <strong>{payment.method}</strong>
                  <span>အကောင့်အမည် — {payment.accountName}</span>
                  <span>ဖုန်းနံပါတ် — {payment.phone}</span>
                </div>
              ))}
            </section>

            <section className="education-side-panel">
              <div className="education-panel-label"><span />စာရင်းသွင်းရန်</div>
              <p>{programme.registrationContactDescription}</p>
              {programme.registrationEmails.map((email) => (
                <a className="education-contact-link" href={`mailto:${email}`} key={email}>
                  <Mail size={16} />{email}<ArrowUpRight size={15} />
                </a>
              ))}
            </section>
          </aside>
        </div>

        <EducationProgrammeGallery programme={programme} />

        <section className="education-contact-strip">
          <div>
            <div className="education-panel-label"><span />အသေးစိတ်မေးမြန်းရန်</div>
            <h2>{programme.contactHeading}</h2>
          </div>
          <div className="education-social-links">
            <a href={programme.telegramUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} />Telegram</a>
            <a href={programme.facebookUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={16} />Facebook Messenger</a>
            <span><MessageCircle size={16} />Viber / WhatsApp — {programme.contactPhone}</span>
          </div>
        </section>
      </section>
      <ProjectCTA />
    </>
  );
}
