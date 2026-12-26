import { ArrowLeft, ArrowUpRight, MessageCircle, Phone, Send, Users } from "lucide-react";
import { PageMeta } from "@/components/site/Layout";

export default function Payment() {
  return (
    <>
      <PageMeta
        title="Contact for CAD Manager Handbook — Effective Engineering Group"
        description="Contact Effective Engineering Group to get the CAD Manager Handbook, priced at MMK 20,000."
      />
      <section className="shell payment-page">
        <a href="/books" className="text-link payment-back">
          <ArrowLeft size={17} /> Back to Books
        </a>
        <div className="payment-layout">
          <div>
            <span className="eyebrow"><span /> BOOK CONTACT / SOCIAL MEDIA</span>
            <h1>CAD Manager<br /><em>Handbook.</em></h1>
            <p className="payment-intro">
              A professional CAD management guide for managers, coordinators and technical teams.
            </p>
            <div className="payment-price">MMK 20,000</div>
            <div className="payment-notice">
              <Users size={19} />
              <p>
                Please contact Effective Engineering Group through one of the social channels below to ask about the book, availability and delivery. Payment instructions are not shown on this page.
              </p>
            </div>
            <a href="/books/cad-manager-handbook-sample-chapters.pdf" target="_blank" rel="noreferrer" className="text-link payment-sample-link">
              Read the 47-page sample edition <ArrowUpRight size={17} />
            </a>
            <div className="social-contact-grid">
              <a href="https://t.me/uaungmyatkyaw" target="_blank" rel="noreferrer" className="social-contact-link">
                <Send size={18} /><span>Telegram<small>@uaungmyatkyaw</small></span><ArrowUpRight size={15} />
              </a>
              <a href="https://www.facebook.com/Effective.Engineering.Design" target="_blank" rel="noreferrer" className="social-contact-link">
                <MessageCircle size={18} /><span>Facebook<small>Effective Engineering Design</small></span><ArrowUpRight size={15} />
              </a>
              <a href="https://wa.me/959421017201" target="_blank" rel="noreferrer" className="social-contact-link">
                <Phone size={18} /><span>WhatsApp<small>+95 942 101 7201</small></span><ArrowUpRight size={15} />
              </a>
              <a href="viber://chat?number=%2B959421017201" className="social-contact-link">
                <Phone size={18} /><span>Viber<small>+95 942 101 7201</small></span><ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="payment-cover-wrap">
            <img src="/books/cad-manager-handbook-cover.webp" alt="CAD Manager Handbook cover" />
          </div>
        </div>
        <div className="payment-details-grid">
          <article>
            <span className="ebook-panel-label">ABOUT THIS BOOK</span>
            <h2>A structured guide for CAD teams</h2>
            <p>
              This first-edition handbook addresses common Design Office problems such as inconsistent layer names, templates, file structures and project close-out. It covers CAD Manager responsibilities, standards, templates, project setup, backup, software deployment, automation, quality control and team training.
            </p>
          </article>
          <article>
            <span className="ebook-panel-label">CONTACT OPTIONS</span>
            <h2>Ask about the book</h2>
            <p>
              Send a message through Telegram, Facebook, WhatsApp or Viber. The social links are provided for book enquiries and customer contact.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
