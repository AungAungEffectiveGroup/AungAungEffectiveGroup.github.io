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
            <h2>Details coming from the PDF</h2>
            <p>
              The full About This Book description, contents and sample chapter will be extracted and added when the book PDF is uploaded.
            </p>
          </article>
          <article>
            <span className="ebook-panel-label">NEXT STEP</span>
            <h2>Choose a payment method</h2>
            <p>
              KBZPay, WavePay, bank transfer or another provider can be added here once the account information and delivery preference are confirmed.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
