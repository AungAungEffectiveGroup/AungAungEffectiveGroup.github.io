import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { PageMeta, PageHeading } from "@/components/site/Layout";

const socialContacts = [
  {
    label: "Telegram",
    detail: "@uaungmyatkyaw",
    href: "https://t.me/uaungmyatkyaw",
    icon: Send,
  },
  {
    label: "Facebook",
    detail: "Effective Engineering Design",
    href: "https://www.facebook.com/Effective.Engineering.Design",
    icon: MessageCircle,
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
  "aungmyatkyaw@gmail.com",
  "aung.myatkyaw@effectivegroup.org",
];

export default function Contact() {
  return (
    <>
      <PageMeta
        title="Contact Effective Engineering Group"
        description="Contact Effective Engineering Group through social media or email."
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
            Choose the channel that works best for you. These links are available for book enquiries, engineering services, project discussions, and general contact.
          </p>
        </div>
        <div className="contact-social-panel">
          <span className="ebook-panel-label">SOCIAL MEDIA</span>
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
          <span className="ebook-panel-label">EMAIL CONTACT</span>
          <h2>Write to us.</h2>
          <p>For detailed enquiries, send an email to any of the addresses below.</p>
        </div>
        <div className="contact-email-list">
          {emailContacts.map(email => (
            <a key={email} href={`mailto:${email}`} className="contact-email-link">
              <Mail size={18} />
              <span>{email}</span>
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
