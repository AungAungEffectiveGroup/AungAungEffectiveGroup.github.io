import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, ArrowRight, Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/books", label: "Books" },
  { href: "/free-tutorials", label: "Free Tutorials" },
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
      <picture
        className="brand-mark"
        aria-hidden="true"
      >
        <source srcSet="/images/golden_effective_logo.svg" type="image/svg+xml" />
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
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="theme-button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link href="/contact" className="header-cta">
              Let’s Talk <ArrowUpRight size={17} />
            </Link>
            <button
              ref={menuToggle}
              className="mobile-toggle"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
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
                {item.label}
                <ArrowUpRight size={18} />
              </Link>
            ))}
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
              Engineering excellence since 2012.
              <br />
              Structural thinking. Practical delivery.
            </p>
          </div>
          <div className="footer-nav">
            <span className="overline">EXPLORE</span>
            {navigation.slice(1).map(item => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="footer-note">
            <span className="overline">THE NEXT CHAPTER</span>
            <h3>
              It begins with
              <br />a conversation.
            </h3>
            <Link href="/contact" className="text-link">
              Start your project <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 Effective Engineering Group</span>
          <span>PRECISION. PURPOSE. PROGRESS.</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top ↑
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
  useEffect(() => {
    document.title = title;
    for (const [key, value] of [
      ["description", description],
      ["og:title", title],
      ["og:description", description],
      ["twitter:title", title],
      ["twitter:description", description],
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
  }, [title, description]);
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
  return (
    <section className="page-heading shell">
      <div className="eyebrow">
        <span />
        {eyebrow}
      </div>
      <div className="page-heading-row">
        <h1>
          {title}
          <br />
          <em>{accent}</em>
        </h1>
        <p>{description}</p>
      </div>
      <div className="heading-baseline">
        <span>ENGINEERING WITH PURPOSE</span>
        <span>EFFECTIVE / EST. 2012</span>
      </div>
    </section>
  );
}

export function ProjectCTA() {
  return (
    <section className="project-cta">
      <div className="shell cta-inner">
        <div>
          <div className="eyebrow">
            <span />
            FROM BRIEF TO DELIVERY
          </div>
          <h2>
            Have a project brief?
            <br />
            <em>Let’s develop it.</em>
          </h2>
        </div>
        <Link className="button button-copper" href="/contact">
          Discuss Your Project <ArrowRight size={18} />
        </Link>
      </div>
      <span className="cta-decoration" aria-hidden="true">
        +
      </span>
    </section>
  );
}
