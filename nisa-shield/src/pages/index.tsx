import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { PreferenceControls, usePreferences } from "@/lib/preferences";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  Eye,
  Fingerprint,
  Image as ImageIcon,
  LockKeyhole,
  Menu,
  MessageCircle,
  Search,
  Shield,
  UserRound,
  X,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Fingerprint,
    title: "Add sample photos or a URL",
    description:
      "Choose photos or enter a URL to preview the flow. Your photos stay in this browser.",
  },
  {
    number: "02",
    icon: Search,
    title: "Review example results",
    description:
      "See how illustrative results are presented. This page does not search the web.",
  },
  {
    number: "03",
    icon: Shield,
    title: "Preview a report draft",
    description:
      "Prepare a report using an example result. Nothing is submitted or sent.",
  },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = usePreferences();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    if (!("IntersectionObserver" in window)) {
      return () => window.removeEventListener("keydown", closeOnEscape);
    }

    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      observer.disconnect();
      document.body.classList.remove("motion-ready");
    };
  }, []);

  return (
    <>
      <Head>
        <title>NisaShield AI — Your image. Your decision.</title>
        <meta
          name="description"
          content="Explore image safety tools, review illustrative results, and prepare a report. Photos stay in your browser."
        />
      </Head>
      <main>
        <header className="site-header">
          <Link className="wordmark" href="/" aria-label="NisaShield AI home">
            <span className="brand-mark">
              <Eye size={19} strokeWidth={1.8} />
            </span>
            <span>NisaShield AI</span>
          </Link>
          <button
            className="mobile-nav-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav
            className={`header-nav ${menuOpen ? "header-nav-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>{t("How it works")}</a>
            <a href="#approach" onClick={() => setMenuOpen(false)}>{t("Our approach")}</a>
            <PreferenceControls />
            <Link className="button button-dark button-small" href="/dashboard" onClick={() => setMenuOpen(false)}>
              {t("Open search")} <ArrowUpRight size={15} />
            </Link>
          </nav>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <h1>
              {t("Your image.")}
              <br />
              <em>{t("Your decision.")}</em>
            </h1>
            <p className="hero-intro">
              {t("Explore a private browser preview of image search and report tools. Your photos stay in this browser.")}
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/dashboard">
                {t("Explore the preview")} <ArrowRight size={17} />
              </Link>
              <a className="text-link" href="#how-it-works">
                {t("See how it works")} <ArrowDown size={15} />
              </a>
            </div>
          </div>

          <div className="hero-art" aria-label="Illustration of a private photo search">
            <div className="art-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait-card">
              <div className="portrait-top">
                <span className="mini-dot" /> PRIVATE SESSION
                <span className="portrait-menu">···</span>
              </div>
              <div className="portrait">
                <div className="portrait-halo" />
                <div className="woman-portrait" aria-hidden="true">
                  <span className="woman-hair-back" />
                  <span className="woman-neck" />
                  <span className="woman-shoulders" />
                  <span className="woman-face">
                    <span className="woman-fringe" />
                    <span className="woman-eye woman-eye-left" />
                    <span className="woman-eye woman-eye-right" />
                    <span className="woman-nose" />
                    <span className="woman-mouth" />
                  </span>
                  <span className="woman-hair-side woman-hair-left" />
                  <span className="woman-hair-side woman-hair-right" />
                </div>
                <div className="scan-line" />
                <span className="scan-corner corner-tl" />
                <span className="scan-corner corner-tr" />
                <span className="scan-corner corner-bl" />
                <span className="scan-corner corner-br" />
              </div>
              <div className="portrait-foot">
                <span className="foot-icon"><ImageIcon size={16} /></span>
                <span><strong>{t("Your image, your decision")}</strong><small>{t("Nothing sent automatically")}</small></span>
                <span className="foot-check"><Check size={14} /></span>
              </div>
            </div>
            <div className="floating-note note-top">{t("A preview, not identity matching")}</div>
            <div className="floating-note note-bottom"><LockKeyhole size={14} /> {t("Only you decide")}</div>
            <span className="art-caption">{t("Your image. Your decision.")}</span>
          </div>
        </section>

        <section className="trust-strip" aria-label="How NisaShield AI works">
          <div className="trust-track">
            <div className="trust-group">
              <span><LockKeyhole size={17} /> {t("Browser-only preview")}</span>
              <span><Search size={17} /> {t("Fictional results")}</span>
              <span><Globe size={17} /> {t("No web search")}</span>
              <span><ImageIcon size={17} /> {t("No image upload")}</span>
              <span><MessageCircle size={17} /> {t("No private chat access")}</span>
              <span><Check size={17} /> {t("You review every sample")}</span>
            </div>
            <div className="trust-group" aria-hidden="true">
              <span><LockKeyhole size={17} /> {t("Browser-only preview")}</span>
              <span><Search size={17} /> {t("Fictional results")}</span>
              <span><Globe size={17} /> {t("No web search")}</span>
              <span><ImageIcon size={17} /> {t("No image upload")}</span>
              <span><MessageCircle size={17} /> {t("No private chat access")}</span>
              <span><Check size={17} /> {t("You review every sample")}</span>
            </div>
          </div>
        </section>

        <section className="how-section section-wrap" id="how-it-works">
          <div className="section-heading">
            <div className="reveal-on-scroll">
              <p className="eyebrow">{t("A clear next step, when you need one")}</p>
              <h2>{t("Three steps.")}<br /><em>{t("You stay in control.")}</em></h2>
            </div>
            <p className="section-summary reveal-on-scroll">
              {t("Explore the image search flow with example results and a report draft. No image or URL is sent to a search provider.")}
            </p>
          </div>
          <div className="steps-grid">
            {steps.map(({ number, icon: Icon, title, description }) => (
              <article className="step-card reveal-on-scroll" key={number}>
                <div className="step-top"><span>{number}</span><Icon size={20} /></div>
                <h3>{t(title)}</h3>
                <p>{t(description)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="limits-section" id="approach" aria-label="Our approach">
          <div className="limit-item reveal-on-scroll">
            <span className="limits-icon"><Globe size={21} /></span>
            <span>{t("Photos stay local")}</span>
          </div>
          <div className="limit-item reveal-on-scroll">
            <span className="limits-icon"><MessageCircle size={21} /></span>
            <span>{t("No private chats")}</span>
          </div>
          <div className="limit-item reveal-on-scroll">
            <span className="limits-icon"><UserRound size={21} /></span>
            <span>{t("No face identification")}</span>
          </div>
          <div className="limit-item reveal-on-scroll">
            <span className="limits-icon"><Check size={21} /></span>
            <span>{t("You choose what happens")}</span>
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-brand">
            <Link className="wordmark" href="/" aria-label="NisaShield AI home">
              <span className="brand-mark"><Eye size={17} /></span>
              <span>NisaShield AI</span>
            </Link>
            <span className="footer-tagline">{t("An image safety preview")}</span>
          </div>
          <nav className="footer-socials" aria-label="Social media">
            <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="social-icon-dot" cx="17.6" cy="6.8" r="1" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 9v10M5 5.2v.1M10 19v-5.3c0-2 1.1-3.2 2.8-3.2s2.7 1.2 2.7 3.2V19M10 10.5V19M3.5 9h3v10h-3zM10 9h3v1.5c.6-1 1.6-1.8 3.1-1.8 2.6 0 4 1.7 4 4.7V19h-3v-5.2c0-1.8-.6-2.7-1.9-2.7s-2.2 1-2.2 2.8V19h-3z" />
              </svg>
            </a>
            <a href="https://www.youtube.com/" aria-label="YouTube" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="4" />
                <path className="social-icon-fill" d="m10 9 5 3-5 3z" />
              </svg>
            </a>
          </nav>
          <span className="footer-credit">
            <span>{t("Created by")}</span>
            <strong>Benat innovator</strong>
          </span>
        </footer>
      </main>
    </>
  );
}
