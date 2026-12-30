import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, ArrowRight, Menu, X, Sun, Moon, Facebook, Send, Youtube } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { localize } from "@/data/language";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/books", label: "Books" },
  { href: "/training", label: "Training" },
  { href: "/educational-programme", label: "Educational Programme" },
  { href: "/about-aung-myat-kyaw", label: "About" },
  { href: "/free-resources", label: "Free Resources" },
  { href: "/recommended-web-resources", label: "Web Resources" },
  { href: "/contact", label: "Contact" },
];

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="brand"
      aria-label="Effective Engineering Group home"
    >
      <picture className="brand-mark" aria-hidden="true">
        <source
          srcSet="/images/golden_effective_logo.svg"
          type="image/svg+xml"
        />
        <img src="/images/golden_effective_logo.png" alt="" />
      </picture>
      <span className="brand-wordmark">
        EFFECTIVE<span>ENGINEERING GROUP</span>
      </span>
      {!compact && <span className="brand-divider" />}
    </Link>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [currentLocation] = useLocation();
  const location =
    currentLocation === "/index.html"
      ? "/"
      : currentLocation.replace(/\.html$/, "");
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuToggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={location === item.href ? "active" : ""}
                aria-current={location === item.href ? "page" : undefined}
              >
                {localize(item.label, language)}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div
              className="language-switcher"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                className={language === "my" ? "active" : ""}
                onClick={() => setLanguage("my")}
                aria-pressed={language === "my"}
              >
                မြန်မာ
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                className={language === "en" ? "active" : ""}
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
              >
                English
              </button>
            </div>
            <button
              className="theme-button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link href="/contact" className="header-cta">
              {localize("Let’s Talk", language)} <ArrowUpRight size={17} />
            </Link>
            <button
              ref={menuToggle}
              className="mobile-toggle"
              onClick={() => setOpen(!open)}
              aria-label={
                open
                  ? language === "my"
                    ? "Menu ပိတ်ရန်"
                    : "Close menu"
                  : language === "my"
                    ? "Menu ဖွင့်ရန်"
                    : "Open menu"
              }
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            className="mobile-nav shell"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            {navigation.map(item => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={location === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {localize(item.label, language)}
                <ArrowUpRight size={18} />
              </Link>
            ))}
            <div
              className="mobile-language-switcher"
              role="group"
              aria-label="Language"
            >
              <span>{language === "my" ? "ဘာသာစကား" : "Language"}</span>
              <div>
                <button
                  type="button"
                  className={language === "my" ? "active" : ""}
                  onClick={() => {
                    setLanguage("my");
                    setOpen(false);
                  }}
                  aria-pressed={language === "my"}
                >
                  မြန်မာ
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  className={language === "en" ? "active" : ""}
                  onClick={() => {
                    setLanguage("en");
                    setOpen(false);
                  }}
                  aria-pressed={language === "en"}
                >
                  English
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="shell footer-top">
          <div>
            <Brand compact />
            <p>
              {localize("Engineering excellence since 2012.", language)}
              <br />
              {localize("Structural thinking. Practical delivery.", language)}
            </p>
          </div>
          <div className="footer-nav">
            <span className="overline">{localize("EXPLORE", language)}</span>
            {navigation.slice(1).map(item => (
              <Link key={item.href} href={item.href}>
                {localize(item.label, language)}
              </Link>
            ))}
          </div>
          <div className="footer-social">
            <span className="overline">{language === "my" ? "လူမှုကွန်ရက်များ" : "FOLLOW / CONNECT"}</span>
            <a href="https://www.facebook.com/Effective.Engineering.Design" target="_blank" rel="noreferrer" className="footer-social-link">
              <Facebook size={16} /><span>Facebook<small>Effective Engineering Design</small></span><ArrowUpRight size={14} />
            </a>
            <a href="https://www.youtube.com/@aungmyatkyawlesson" target="_blank" rel="noreferrer" className="footer-social-link">
              <Youtube size={16} /><span>YouTube<small>@aungmyatkyawlesson</small></span><ArrowUpRight size={14} />
            </a>
            <a href="https://t.me/uaungmyatkyaw" target="_blank" rel="noreferrer" className="footer-social-link">
              <Send size={16} /><span>Telegram<small>@uaungmyatkyaw</small></span><ArrowUpRight size={14} />
            </a>
          </div>
          <div className="footer-note">
            <span className="overline">
              {localize("THE NEXT CHAPTER", language)}
            </span>
            <h3>
              {localize("It begins with", language)}
              <br />
              {localize("a conversation.", language)}
            </h3>
            <Link href="/contact" className="text-link">
              {localize("Start your project", language)}{" "}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 Effective Engineering Group</span>
          <span>PRECISION. PURPOSE. PROGRESS.</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {localize("Back to top ↑", language)}
          </button>
        </div>
      </footer>
    </>
  );
}

export function PageMeta({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const { language } = useLanguage();
  useEffect(() => {
    const localizedTitle = localize(title, language);
    const localizedDescription = localize(description, language);
    document.title = localizedTitle;
    for (const [key, value] of [
      ["description", localizedDescription],
      ["og:title", localizedTitle],
      ["og:description", localizedDescription],
      ["twitter:title", localizedTitle],
      ["twitter:description", localizedDescription],
    ]) {
      const isProperty = key.startsWith("og:");
      let tag = document.querySelector<HTMLMetaElement>(
        `meta[${isProperty ? "property" : "name"}="${key}"]`
      );
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(isProperty ? "property" : "name", key);
        document.head.appendChild(tag);
      }
      tag.content = value;
    }
  }, [title, description, language]);
  return null;
}

export function PageHeading({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
}) {
  const { language } = useLanguage();
  return (
    <section className="page-heading shell">
      <div className="eyebrow">
        <span />
        {localize(eyebrow, language)}
      </div>
      <div className="page-heading-row">
        <h1>
          {localize(title, language)}
          <br />
          <em>{localize(accent, language)}</em>
        </h1>
        <p>{localize(description, language)}</p>
      </div>
      <div className="heading-baseline">
        <span>{localize("ENGINEERING WITH PURPOSE", language)}</span>
        <span>EFFECTIVE / EST. 2012</span>
      </div>
    </section>
  );
}

export function ProjectCTA() {
  const { language } = useLanguage();
  return (
    <section className="project-cta">
      <div className="shell cta-inner">
        <div>
          <div className="eyebrow">
            <span />
            {localize("FROM BRIEF TO DELIVERY", language)}
          </div>
          <h2>
            {language === "my"
              ? "Project brief ရှိပါသလား?"
              : "Have a project brief?"}
            <br />
            <em>
              {language === "my"
                ? "အတူတကွ ဖော်ဆောင်ကြရအောင်။"
                : "Let’s develop it."}
            </em>
          </h2>
        </div>
        <Link className="button button-copper" href="/contact">
          {localize("Discuss Your Project", language)} <ArrowRight size={18} />
        </Link>
      </div>
      <span className="cta-decoration" aria-hidden="true">
        +
      </span>
    </section>
  );
}
