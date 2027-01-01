import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const partnerContactUrl = "https://wa.me/959421017201";

export default function PartnerSponsors({ className = "" }: { className?: string }) {
  const { language } = useLanguage();
  const isMyanmar = language === "my";

  return (
    <section
      className={`shell partner-sponsors-section ${className}`.trim()}
      aria-labelledby="partner-sponsors-title"
    >
      <div className="partner-sponsors-heading">
        <div>
          <div className="eyebrow"><span />PARTNERSHIPS</div>
          <h2 id="partner-sponsors-title">Our Partners / Sponsors</h2>
        </div>
        <p>
          {isMyanmar
            ? "လက်တွေ့ကျသော Engineering၊ သင်တန်းနှင့် Knowledge Sharing ကို ပံ့ပိုးပေးသော မိတ်ဖက်များကို ကြိုဆိုပါသည်။"
            : "We welcome partners who support practical engineering, learning and knowledge sharing."}
        </p>
      </div>

      <div className="partner-sponsors-grid">
        <a
          className="partner-logo-card"
          href={partnerContactUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Your Logo Here — Become a Partner. Contact us on WhatsApp."
        >
          <span className="partner-logo-placeholder">
            <span className="partner-logo-placeholder-mark" aria-hidden="true">
              <span className="partner-logo-plus">+</span>
              <span>PARTNER / SPONSOR</span>
            </span>
            <strong className="partner-logo-title">Your Logo Here — Become a Partner</strong>
          </span>
          <span className="partner-logo-action">
            {isMyanmar ? "WhatsApp မှ ဆက်သွယ်ရန်" : "Contact on WhatsApp"}
            <ArrowUpRight size={15} />
          </span>
        </a>
      </div>
    </section>
  );
}
