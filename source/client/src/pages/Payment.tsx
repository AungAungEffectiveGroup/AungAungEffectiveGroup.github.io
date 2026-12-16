import { ArrowLeft, ArrowUpRight, CreditCard } from "lucide-react";
import { PageMeta } from "@/components/site/Layout";

export default function Payment() {
  return (
    <>
      <PageMeta
        title="Buy CAD Manager Handbook — Effective Engineering Group"
        description="Temporary payment information page for CAD Manager Handbook, priced at MMK 20,000."
      />
      <section className="shell payment-page">
        <a href="/books" className="text-link payment-back">
          <ArrowLeft size={17} /> Back to Books
        </a>
        <div className="payment-layout">
          <div>
            <span className="eyebrow"><span /> TEMPORARY PAYMENT PAGE</span>
            <h1>CAD Manager<br /><em>Handbook.</em></h1>
            <p className="payment-intro">
              A professional CAD management guide for managers, coordinators and technical teams.
            </p>
            <div className="payment-price">MMK 20,000</div>
            <div className="payment-notice">
              <CreditCard size={19} />
              <p>
                Payment instructions are being prepared. This temporary page records the book and price only. The final payment method and delivery process will be added after the payment account details are confirmed.
              </p>
            </div>
            <a href="/books/cad-manager-handbook-sample-chapters.pdf" target="_blank" rel="noreferrer" className="text-link payment-sample-link">
              Read the 47-page sample edition <ArrowUpRight size={17} />
            </a>
            <a href="/contact" className="button button-copper">
              Request payment details <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="payment-cover-wrap">
            <img src="/books/cad-manager-handbook-cover.png" alt="CAD Manager Handbook cover" />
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
            <span className="ebook-panel-label">SAMPLE EDITION</span>
            <h2>47 pages to preview</h2>
            <p>
              The sample includes the About This Book page, full contents, Preface, CAD Manager responsibilities and CAD Standards chapters. Payment instructions will be added after the payment account information is confirmed.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
