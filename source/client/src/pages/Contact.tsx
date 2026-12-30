import { ArrowUpRight, Facebook, Mail, MessageCircle, Phone, Send, Youtube } from "lucide-react";
import { PageMeta, PageHeading } from "@/components/site/Layout";
import { teklaChannelUrl, telegramUrl } from "@/data/teklaTraining";

const socialContacts = [
  {
    label: "Facebook",
    detail: "Effective Engineering Design",
    href: "https://www.facebook.com/Effective.Engineering.Design",
    icon: Facebook,
  },
  {
    label: "YouTube",
    detail: "@aungmyatkyawlesson",
    href: teklaChannelUrl,
    icon: Youtube,
  },
  {
    label: "Telegram",
    detail: "@uaungmyatkyaw",
    href: telegramUrl,
    icon: Send,
  },
  {
    label: "WhatsApp",
    detail: "+95 942 101 7201",
    href: "https://wa.me/959421017201",
    icon: Phone,
  },
  {
    label: "Viber",
    detail: "+95 942 101 7201",
    href: "viber://chat?number=%2B959421017201",
    icon: Phone,
  },
];

const emailContacts = [
  "effectivegroup@outlook.com",
  "aung.myatkyaw@effectivegroup.org",
];

const phoneContacts = ["+959421017201", "+959891842473"];

export default function Contact() {
  return (
    <>
      <PageMeta
        title="Contact Effective Engineering Group"
        description="Contact Effective Engineering Group through Facebook, YouTube, Telegram, email, or phone."
      />
      <PageHeading
        eyebrow="CONTACT EFFECTIVE ENGINEERING GROUP"
        title="Let’s connect."
        accent="Start a conversation."
        description="For book enquiries, engineering services and general enquiries, contact us through social media or email."
      />
      <section className="shell contact-social-page">
        <div className="contact-social-intro">
          <div className="eyebrow">
            <span />SOCIAL MEDIA CONTACT
          </div>
          <h2>
            Direct lines.
            <br />
            <em>Direct answers.</em>
          </h2>
          <p>
            Choose the channel that works best for you. These links are available for book enquiries, engineering discussions, learning updates, and general contact.
          </p>
        </div>
        <div className="contact-social-panel">
          <span className="ebook-panel-label">FOLLOW / CONNECT</span>
          <div className="social-contact-grid">
            {socialContacts.map(({ label, detail, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="social-contact-link">
                <Icon size={18} />
                <span>{label}<small>{detail}</small></span>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="shell contact-email-section">
        <div>
          <span className="ebook-panel-label">CONTACT DETAILS</span>
          <h2>Write or call.</h2>
          <p>For detailed enquiries, use email or phone. Our office address is below.</p>
          <address className="contact-address">
            No. 58, 21st Street, Lower Block,
            <br />
            Latha Township, Yangon, Myanmar
          </address>
        </div>
        <div className="contact-email-list">
          {emailContacts.map(email => (
            <a key={email} href={`mailto:${email}`} className="contact-email-link">
              <Mail size={18} />
              <span>{email}</span>
              <ArrowUpRight size={15} />
            </a>
          ))}
          {phoneContacts.map(phone => (
            <a key={phone} href={`tel:${phone}`} className="contact-email-link">
              <Phone size={18} />
              <span>{phone}</span>
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
