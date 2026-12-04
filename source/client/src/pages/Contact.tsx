import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Check,
  RotateCcw,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { PageMeta, PageHeading } from "@/components/site/Layout";
import { services } from "@/data/content";

type Inquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};
const blank: Inquiry = {
  name: "Aung Myat Kyaw",
  email: "aung.myatkyaw@effectivegroup.org",
  company: "Effective Engineering Group",
  service: "Commercial project",
  budget: "Exploring an idea",
  message: "We will build your future with all affords",
};

function downloadBrief(values: Inquiry) {
  const content = `# Project Inquiry — Effective Engineering Group\n\nPrepared: ${new Date().toLocaleDateString("en-GB")}\n\n## Contact\n\nName: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company || "Not provided"}\n\n## Project\n\nArea of interest: ${values.service}\nProject stage: ${values.budget || "Not specified"}\n\n## Project details\n\n${values.message}\n\n---\nThis brief was prepared locally in your browser. It has not been sent to Effective Engineering Group. Share it with your chosen company contact when contact details are available.\n`;
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "effective-engineering-project-inquiry.md";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Contact() {
  const requestedService =
    typeof window !== "undefined"
      ? (new URLSearchParams(window.location.search).get("service") ?? "")
      : "";
  const options = [
    ...services.map(service => service.title),
    "Commercial project",
    "Infrastructure project",
    "Industrial project",
    "Residential project",
    "General inquiry",
  ];
  const [form, setForm] = useState<Inquiry>({
    ...blank,
    service: options.includes(requestedService) ? requestedService : "",
  });
  const [ready, setReady] = useState(false);
  const update = (field: keyof Inquiry, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    downloadBrief(form);
    setReady(true);
  };
  return (
    <>
      <PageMeta
        title="Start a Conversation — Effective Engineering Group"
        description="Prepare a clear engineering project inquiry. Outline your goals, requirements, and the expertise you need for your next project."
      />
      <PageHeading
        eyebrow="LET’S TALK"
        title="Your next project."
        accent="Our next conversation."
        description="Tell us what you have in mind. A clearer brief is the first step toward a considered engineering solution."
      />
      <section className="shell contact-section">
        <aside className="contact-aside">
          <div className="eyebrow">
            <span />A BETTER STARTING POINT
          </div>
          <h2>
            Big ideas.
            <br />
            <em>Clear beginnings.</em>
          </h2>
          <p>
            Whether you’re exploring an idea or ready to define the details,
            start with what matters most to your project.
          </p>
          <div className="contact-steps">
            <div>
              <span>01</span>
              <p>
                <strong>Share your vision</strong>Describe your goals and the
                challenge you’re working through.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <strong>Define the right expertise</strong>Choose a discipline,
                or tell us you’re still exploring.
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <strong>Keep a clear brief</strong>Download your inquiry, ready
                for your first conversation.
              </p>
            </div>
          </div>
          <div className="contact-availability">
            <span className="status-dot" />
            <div>
              <strong>A conversation is the first step.</strong>
              <p>
                Effective Engineering Group · {" "}
                <a href="mailto:aung.myatkyaw@effectivegroup.org">
                  aung.myatkyaw@effectivegroup.org
                </a>
              </p>
            </div>
          </div>
        </aside>
        <div className="inquiry-panel">
          {ready ? (
            <div className="inquiry-success" role="status">
              <span className="success-icon">
                <Check size={30} />
              </span>
              <div className="eyebrow">YOUR FIRST STEP, COMPLETE</div>
              <h2>
                Your brief
                <br />
                is <em>ready.</em>
              </h2>
              <p>
                Your project inquiry has been prepared and downloaded. Keep it
                for your records and share it with your company contact.
              </p>
              <div className="success-summary">
                <span>PREPARED FOR</span>
                <strong>{form.name}</strong>
                <span>{form.service}</span>
              </div>
              <p className="form-disclaimer">
                No message has been sent. Contact delivery can be connected once
                company details are supplied.
              </p>
              <button
                className="button button-copper"
                onClick={() => downloadBrief(form)}
              >
                Download Again <Download size={17} />
              </button>
              <button
                className="text-link edit-inquiry"
                onClick={() => setReady(false)}
              >
                Edit your inquiry <RotateCcw size={15} />
              </button>
            </div>
          ) : (
            <>
              <div className="form-heading">
                <FileText size={23} strokeWidth={1.3} />
                <div>
                  <h2>Prepare your inquiry</h2>
                  <p>A few details to start a meaningful conversation.</p>
                </div>
              </div>
              <form onSubmit={submit}>
                <div className="form-grid">
                  <label>
                    Your name <span>*</span>
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      placeholder="Full name"
                      maxLength={100}
                      value={form.name}
                      onChange={event => update("name", event.target.value)}
                    />
                  </label>
                  <label>
                    Email address <span>*</span>
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      maxLength={254}
                      value={form.email}
                      onChange={event => update("email", event.target.value)}
                    />
                  </label>
                  <label className="full-field">
                    Company / organization
                    <input
                      name="company"
                      autoComplete="organization"
                      placeholder="Company name (optional)"
                      maxLength={150}
                      value={form.company}
                      onChange={event => update("company", event.target.value)}
                    />
                  </label>
                  <label>
                    Area of interest <span>*</span>
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={event => update("service", event.target.value)}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {options.map(option => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Project stage
                    <select
                      name="stage"
                      value={form.budget}
                      onChange={event => update("budget", event.target.value)}
                    >
                      <option value="">Select stage (optional)</option>
                      <option>Exploring an idea</option>
                      <option>Planning & feasibility</option>
                      <option>Design development</option>
                      <option>Ready for construction</option>
                      <option>Existing building review</option>
                    </select>
                  </label>
                  <label className="full-field">
                    Tell us about your project <span>*</span>
                    <textarea
                      name="message"
                      required
                      minLength={10}
                      maxLength={5000}
                      rows={5}
                      placeholder="Your vision, location, timeline, and the challenges you’d like to solve…"
                      value={form.message}
                      onChange={event => update("message", event.target.value)}
                    />
                    <span className="field-hint">
                      At least 10 characters. Include as much or as little
                      detail as you have.
                    </span>
                  </label>
                </div>
                <div className="form-bottom">
                  <span>* Required fields</span>
                  <button type="submit" className="button button-copper">
                    Download Inquiry Brief <ArrowRight size={18} />
                  </button>
                </div>
                <p className="form-disclaimer">
                  <ShieldCheck size={16} />
                  Your details stay in this browser. This form downloads a
                  brief; it does not send a message.
                </p>
              </form>
            </>
          )}
        </div>
      </section>
      <section className="contact-resource shell">
        <div>
          <span className="overline">NOT SURE WHERE TO BEGIN?</span>
          <h3>A thoughtful brief makes all the difference.</h3>
        </div>
        <a
          className="text-link"
          href="/resources/project-brief-checklist.md"
          download
        >
          Download our project checklist <ArrowUpRight size={18} />
        </a>
      </section>
    </>
  );
}
