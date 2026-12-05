import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  Fingerprint,
  ImagePlus,
  LoaderCircle,
  LockKeyhole,
  Menu,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Smartphone,
  X,
} from "lucide-react";
import { PreferenceControls, usePreferences } from "@/lib/preferences";
import {
  formatFoundAt,
  type Match,
  type ReportDraft,
} from "@/lib/nisa-shield";

type PhotoSlot = { name: string; preview: string };
type ScanState = "idle" | "scanning" | "complete";

function createDemoMatches(): Match[] {
  return [
    {
      id: `demo-match-${Date.now()}`,
      foundOn: "Illustrative image listing",
      pageUrl: "https://example.com/example-image-result",
      foundAt: new Date().toISOString(),
      relevanceScore: 0.94,
      matchType: "full",
      platform: "NisaShield",
      reportTarget: "site_abuse_form",
    },
  ];
}

function createEmptyReport(): ReportDraft {
  return {
    destination: "",
    destinationLabel: "Reporting page URL",
    subject: "",
    body: "",
  };
}

export default function DashboardPage() {
  const { t } = usePreferences();
  const [photos, setPhotos] = useState<(PhotoSlot | null)[]>([null, null, null]);
  const [photoConsent, setPhotoConsent] = useState(false);
  const [matches, setMatches] = useState<Match[]>([]);
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [scanError, setScanError] = useState("");
  const [lensUrl, setLensUrl] = useState("");
  const [lensConsent, setLensConsent] = useState(false);
  const [lensState, setLensState] = useState<ScanState>("idle");
  const [resultSource, setResultSource] = useState<"photos" | "lens" | null>(null);
  const [activeMatch, setActiveMatch] = useState<Match | null>(null);
  const [report, setReport] = useState<ReportDraft | null>(null);
  const [reportError, setReportError] = useState("");
  const [copied, setCopied] = useState(false);
  const [sentReports, setSentReports] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signupStep, setSignupStep] = useState<"signup" | "payment" | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"chapa" | "telebirr">("chapa");
  const [hasUsedFreeSearch, setHasUsedFreeSearch] = useState(false);
  const [demoAccess, setDemoAccess] = useState(false);
  const [demoResults, setDemoResults] = useState(false);
  const fileInputs = useRef<(HTMLInputElement | null)[]>([]);
  const photoUrls = useRef<string[]>([]);
  const photoCount = photos.filter(Boolean).length;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHasUsedFreeSearch(
        window.localStorage.getItem("nisa-free-search-used") === "true",
      );
      setDemoAccess(window.localStorage.getItem("nisa-demo-access") === "true");
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      photoUrls.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    if (!activeMatch && !signupStep) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMatch(null);
        setSignupStep(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeMatch, signupStep]);

  const selectPhoto = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setScanError("Choose a JPEG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setScanError("Each photo must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setScanError("");
    const preview = URL.createObjectURL(file);
    const previous = photos[index];
    if (previous) {
      URL.revokeObjectURL(previous.preview);
      photoUrls.current = photoUrls.current.filter(
        (url) => url !== previous.preview,
      );
    }
    photoUrls.current.push(preview);
    setPhotos((current) => {
      const next = [...current];
      next[index] = { name: file.name, preview };
      return next;
    });
    setMatches([]);
    setScanState("idle");
    setLensState("idle");
    setResultSource(null);
    setDemoResults(false);
    event.target.value = "";
    if (hasUsedFreeSearch && !demoAccess) {
      setSignupStep("signup");
    }
  };

  const continueSignupPreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSignupStep("payment");
  };

  const activatePreviewAccess = () => {
    window.localStorage.setItem("nisa-demo-access", "true");
    setDemoAccess(true);
    setSignupStep(null);
  };

  const removePhoto = (index: number) => {
    const photo = photos[index];
    if (photo) {
      URL.revokeObjectURL(photo.preview);
      photoUrls.current = photoUrls.current.filter(
        (url) => url !== photo.preview,
      );
    }
    setPhotos((current) => {
      const next = [...current];
      next[index] = null;
      return next;
    });
    setMatches([]);
    setScanState("idle");
    setLensState("idle");
    setResultSource(null);
    setDemoResults(false);
    setScanError("");
  };

  const startScan = async () => {
    if (hasUsedFreeSearch && !demoAccess) {
      setSignupStep("signup");
      return;
    }
    if (
      photoCount < 2 ||
      !photoConsent ||
      scanState === "scanning" ||
      lensState === "scanning"
    ) return;
    setScanState("scanning");
    setLensState("idle");
    setScanError("");
    setMatches([]);
    setResultSource("photos");
    await new Promise<void>((resolve) => window.setTimeout(resolve, 450));
    setMatches(createDemoMatches());
    setDemoResults(true);
    setScanState("complete");
    if (!hasUsedFreeSearch) {
      window.localStorage.setItem("nisa-free-search-used", "true");
      setHasUsedFreeSearch(true);
    }
  };

  const searchImageUrl = async () => {
    if (hasUsedFreeSearch && !demoAccess) {
      setSignupStep("signup");
      return;
    }
    if (!lensUrl.trim() || !lensConsent || lensState === "scanning" || scanState === "scanning") return;
    setLensState("scanning");
    setScanState("idle");
    setScanError("");
    setMatches([]);
    setResultSource("lens");

    await new Promise<void>((resolve) => window.setTimeout(resolve, 450));
    setMatches(createDemoMatches());
    setDemoResults(true);
    setLensState("complete");
    if (!hasUsedFreeSearch) {
      window.localStorage.setItem("nisa-free-search-used", "true");
      setHasUsedFreeSearch(true);
    }
  };

  const loadExampleResults = async () => {
    setScanState("scanning");
    setLensState("idle");
    setScanError("");
    setResultSource("photos");
    await new Promise<void>((resolve) => window.setTimeout(resolve, 250));
    setMatches(createDemoMatches());
    setDemoResults(true);
    setScanState("complete");
  };

  const openReport = (match: Match) => {
    setActiveMatch(match);
    setReport(createEmptyReport());
    setReportError("");
    setCopied(false);
  };

  const copyReport = async () => {
    if (!report) return;
    try {
      await navigator.clipboard.writeText(
        `${report.destinationLabel}: ${report.destination}\nSubject: ${report.subject}\n\n${report.body}`,
      );
      setCopied(true);
    } catch {
      setReportError("Clipboard access was blocked. Select and copy the report text.");
    }
  };

  const markAsSent = () => {
    if (!activeMatch) return;
    setSentReports((current) =>
      current.includes(activeMatch.id) ? current : [...current, activeMatch.id],
    );
    setActiveMatch(null);
  };

  return (
    <>
      <Head>
        <title>{t("Photo Search")} — NisaShield AI</title>
        <meta
          name="description"
          content="Explore image safety tools, review example results, and prepare a report."
        />
      </Head>
      <div className="dashboard-shell">
        <aside className={`dashboard-sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
          <Link className="wordmark" href="/">
            <span className="brand-mark"><Search size={18} /></span>
            <span>NisaShield AI</span>
          </Link>
          <p className="sidebar-label">{t("YOUR SPACE")}</p>
          <nav className="dashboard-nav" aria-label="Dashboard navigation">
            <a className="dashboard-nav-item selected" href="#face-watch" onClick={() => setMobileMenuOpen(false)}>
              <Search size={17} /> {t("Photo Search")}
            </a>
            <a className="dashboard-nav-item" href="#matches" onClick={() => setMobileMenuOpen(false)}>
              <Fingerprint size={17} /> {t("Possible matches")}
              {matches.length > 0 && <span className="nav-count">{matches.length}</span>}
            </a>
            <button
              className="dashboard-nav-item"
              type="button"
              onClick={() => {
                setSignupStep("payment");
                setMobileMenuOpen(false);
              }}
            >
              <CreditCard size={17} /> {t("Subscription")}
            </button>
          </nav>
          <div className="sidebar-bottom">
            <div className="sidebar-privacy">
              <span className="privacy-lock"><LockKeyhole size={16} /></span>
              <strong>{t("Private image preview")}</strong>
              <p>{t("Selected photos stay in this browser. No image is uploaded or searched.")}</p>
            </div>
            <Link className="sidebar-back" href="/"><ArrowLeft size={15} /> {t("Back to NisaShield AI")}</Link>
          </div>
        </aside>

        {mobileMenuOpen && (
          <button
            className="sidebar-scrim"
            aria-label="Close navigation"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <main className="dashboard-main">
          <header className="dashboard-topbar">
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="breadcrumb"><span>NisaShield AI</span><span>/</span><strong>{t("Photo Search")}</strong></div>
            <PreferenceControls />
            <span className="demo-pill"><span /> {t("BROWSER-ONLY PREVIEW")}</span>
          </header>

          <div className="dashboard-content">
            <div className="dashboard-heading">
              <div>
                <p className="eyebrow">{t("YOU ARE IN CONTROL")}</p>
                <h1>{t("Photo Search")}</h1>
                <p className="heading-subtitle">
                  {t("A little more visibility. A lot of say in what happens next.")}
                </p>
              </div>
              <div className="last-scan">
                <Clock3 size={15} />
                <span>{scanState === "complete" || lensState === "complete" ? t("Just now") : t("No searches yet")}</span>
              </div>
            </div>

            <section className="watch-panel" id="face-watch">
              <div className="panel-title-row">
                <div className="panel-icon"><Fingerprint size={20} /></div>
                <div>
                  <h2>{t("Search with 2–3 photos")}</h2>
                  <p>{t("Add 2–3 photos to preview the image search flow. Photos stay in this browser.")}</p>
                </div>
                <span className="local-badge"><LockKeyhole size={13} /> {t("PHOTOS STAY IN YOUR BROWSER")}</span>
              </div>

              <div className="upload-grid">
                {photos.map((photo, index) => (
                  <div className={`upload-slot ${photo ? "has-photo" : ""}`} key={index}>
                    <input
                      ref={(element) => { fileInputs.current[index] = element; }}
                      className="visually-hidden"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      aria-label={`Choose photo ${index + 1}`}
                      onChange={(event) => selectPhoto(index, event)}
                      disabled={scanState === "scanning" || lensState === "scanning"}
                    />
                    {photo ? (
                      <>
                        <Image
                          src={photo.preview}
                          alt={`Selected photo ${index + 1}`}
                          fill
                          unoptimized
                          sizes="(max-width: 700px) 30vw, 260px"
                          className="upload-preview"
                        />
                        <button
                          className="remove-photo"
                          aria-label={`Remove ${photo.name}`}
                          onClick={() => removePhoto(index)}
                          disabled={scanState === "scanning" || lensState === "scanning"}
                        >
                          <X size={15} />
                        </button>
                        <span className="photo-caption"><Check size={12} /> {t("Photo added")}</span>
                      </>
                    ) : (
                      <button
                        className="upload-trigger"
                        onClick={() => fileInputs.current[index]?.click()}
                        disabled={scanState === "scanning" || lensState === "scanning"}
                      >
                        <span className="upload-icon"><ImagePlus size={19} /></span>
                        <span className="upload-label">{t("Add a photo")}</span>
                        <span className="upload-help">{t("Clear, everyday photo")}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="upload-footer">
                <p><ShieldCheck size={16} /> JPEG, PNG, or WebP · up to 5 MB each</p>
                <span>{photoCount} of 3 added</span>
              </div>

              <label className="photo-consent">
                <input
                  type="checkbox"
                  checked={photoConsent}
                  onChange={(event) => setPhotoConsent(event.target.checked)}
                  disabled={scanState === "scanning" || lensState === "scanning"}
                />
                <span>{t("I understand this is a local preview. My photos stay in this browser and results are examples.")}</span>
              </label>

              <div className="scan-action-row">
                <div className="scan-action-copy">
                  <strong>{scanState === "complete" ? "Want to check again?" : "Ready when you are"}</strong>
                  <span>
                    {photoCount < 2
                      ? `Add ${2 - photoCount} more ${photoCount === 1 ? "photo" : "photos"} to enable a scan.`
                      : photoConsent
                        ? t("This preview uses example results and does not search the web.")
                        : "Agree to the photo search disclosure to enable a scan."}
                  </span>
                </div>
                <button
                  className="button button-dark scan-button"
                  disabled={
                    photoCount < 2 ||
                    !photoConsent ||
                    scanState === "scanning" ||
                    lensState === "scanning"
                  }
                  onClick={startScan}
                >
                  {scanState === "scanning" ? (
                    <><LoaderCircle className="spin" size={17} /> {t("Preparing sample search…")}</>
                  ) : scanState === "complete" ? (
                    <><Search size={17} /> {t("Run sample search again")}</>
                  ) : (
                    <><Search size={17} /> {t("Run sample search")}</>
                  )}
                  {scanState !== "scanning" && <ArrowUpRight size={15} />}
                </button>
              </div>
              {scanError && <p className="inline-error" role="alert"><CircleAlert size={15} />{scanError}</p>}
            </section>

            <section className="lens-panel" aria-labelledby="lens-title">
              <div className="lens-heading">
                <span className="lens-icon"><Search size={18} /></span>
                <div>
                  <h2 id="lens-title">{t("Or search with an image URL")}</h2>
                  <p>{t("Preview the URL search flow. The URL is not fetched and no service is contacted.")}</p>
                </div>
              </div>
              <label className="field-label lens-label" htmlFor="lens-image-url">
                {t("Public image URL")}
              </label>
              <input
                className="report-input lens-url-input"
                id="lens-image-url"
                type="url"
                inputMode="url"
                autoComplete="url"
                placeholder="https://images.example.com/photo.jpg"
                value={lensUrl}
                disabled={scanState === "scanning" || lensState === "scanning"}
                onChange={(event) => {
                  setLensUrl(event.target.value);
                  setDemoResults(false);
                  if (resultSource === "lens") {
                    setMatches([]);
                    setLensState("idle");
                    setResultSource(null);
                  }
                }}
              />
              <label className="photo-consent lens-consent">
                <input
                  type="checkbox"
                  checked={lensConsent}
                  onChange={(event) => setLensConsent(event.target.checked)}
                />
                <span>
                  {t("I understand this is a local preview. The URL will not be sent or fetched.")}
                </span>
              </label>
              <div className="lens-action-row">
                <p>{t("No URL or image data leaves this browser.")}</p>
                <button
                  className="button button-outline lens-search-button"
                  disabled={
                    !lensUrl.trim() ||
                    !lensConsent ||
                    lensState === "scanning" ||
                    scanState === "scanning"
                  }
                  onClick={searchImageUrl}
                >
                  {lensState === "scanning" ? (
                    <><LoaderCircle className="spin" size={16} /> {t("Preparing sample URL result…")}</>
                  ) : (
                    <><Search size={16} /> {t("Preview sample URL result")}</>
                  )}
                </button>
              </div>
            </section>

            <section className="matches-section" id="matches">
              <div className="matches-heading">
                <div>
                  <div className="matches-title">
                    <h2>{t("Possible matches")}</h2>
                    {matches.length > 0 && <span className="match-count">{matches.length}</span>}
                  </div>
                  <p>{t("Example results are illustrative and are not found by searching the web.")}</p>
                </div>
                <div className="matches-tools">
                  <span className="demo-results-label">
                    <Sparkles size={14} />
                    {demoResults
                      ? t("EXAMPLE RESULT")
                      : t("BROWSER-ONLY PREVIEW")}
                  </span>
                  <button className="demo-load-button" type="button" onClick={loadExampleResults}>
                    <FileText size={14} /> {t("See example result")}
                  </button>
                </div>
              </div>

              {scanState === "scanning" || lensState === "scanning" ? (
                <div className="scan-progress" role="status">
                  <div className="progress-orbit"><Search size={26} /></div>
                  <div>
                    <strong>{lensState === "scanning" ? t("Preparing sample URL result…") : t("Preparing sample image result…")}</strong>
                    <p>{t("No network request is made. This is an illustrative result.")}</p>
                  </div>
                  <div className="progress-track"><span /></div>
                </div>
              ) : matches.length > 0 ? (
                <div className="match-list">
                  {matches.map((match, index) => {
                    const matchLabel = match.matchType === "full"
                      ? "Full image match"
                      : match.matchType === "partial"
                        ? "Partial image match"
                        : "Visual match";
                    const isSent = sentReports.includes(match.id);
                    return (
                      <article className="match-card" key={match.id}>
                        <div className={`match-art match-art-${index + 1}`}>
                          <span className="match-art-icon"><Search size={23} /></span>
                          <span className="match-art-index">0{index + 1}</span>
                        </div>
                        <div className="match-main">
                          <div className="match-source-row">
                            <span className="source-type">{demoResults ? t("Illustrative example") : match.platform}</span>
                            <span className={`confidence-pill ${match.matchType === "full" ? "tone-full" : "tone-partial"}`}>
                              <span /> {matchLabel}
                            </span>
                          </div>
                          <h3>{match.foundOn}</h3>
                          <p className="match-url">{match.pageUrl}</p>
                          <p className="match-date"><Clock3 size={13} /> Found {formatFoundAt(match.foundAt)}</p>
                          {match.relevanceScore !== null && (
                            <p className="match-score">Relevance score: {match.relevanceScore.toFixed(2)}</p>
                          )}
                        </div>
                        <div className="match-actions">
                          {isSent ? (
                            <span className="sent-status"><CheckCircle2 size={15} /> Marked sent</span>
                          ) : (
                            <button className="button button-outline report-button" onClick={() => openReport(match)}>
                              <FileText size={15} /> Report this
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                  <p className="matches-footnote">
                    <CircleAlert size={14} /> {t("Illustrative results only; no live search was performed.")}
                  </p>
                </div>
              ) : (
                <div className="empty-matches">
                  <span className="empty-icon"><Search size={22} /></span>
                  <div>
                    <strong>{resultSource && (scanState === "complete" || lensState === "complete")
                      ? t("No example results to display")
                      : t("Nothing to review yet")}</strong>
                    <p>
                      {resultSource && (scanState === "complete" || lensState === "complete")
                        ? t("There are no example results to display right now.")
                        : t("Add photos or a URL to preview example results.")}
                    </p>
                  </div>
                  <span className="empty-sparkle"><Sparkles size={16} /></span>
                </div>
              )}
            </section>

            <section className="human-control-note">
              <span className="human-control-icon"><Shield size={18} /></span>
              <p><strong>You are always the one who sends.</strong> Fill in the report details, review them, and decide what to do next.</p>
              <span className="human-check"><Check size={14} /></span>
            </section>

            <footer className="dashboard-footer">
              <span>{t("NisaShield AI · private preview")}</span>
            </footer>
          </div>
        </main>
      </div>

      {signupStep && (
        <div
          className="modal-backdrop signup-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSignupStep(null);
          }}
        >
          <section
            className="signup-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="signup-title"
          >
            {signupStep === "signup" ? (
              <>
                <div className="signup-mark"><ShieldCheck size={23} /></div>
                <p className="eyebrow">{t("Try the signup step")}</p>
                <h2 id="signup-title">{t("Create your account")}</h2>
                <p className="signup-intro">{t("Your free search is complete. Continue to the signup and payment steps.")}</p>
                <p className="signup-notice">
                  {t("This signup preview does not create an account or save your details. No subscription will be charged.")}
                </p>
                <form className="signup-form" onSubmit={continueSignupPreview}>
                  <label className="field-label" htmlFor="demo-name">{t("Name")}</label>
                  <input
                    className="report-input"
                    id="demo-name"
                    type="text"
                    autoComplete="off"
                    placeholder=""
                    required
                  />
                  <label className="field-label" htmlFor="demo-email">{t("Email")}</label>
                  <input
                    className="report-input"
                    id="demo-email"
                    type="email"
                    autoComplete="off"
                    placeholder=""
                    required
                  />
                  <button className="button button-dark signup-submit" type="submit">
                    {t("Continue to payment preview")} <ArrowUpRight size={15} />
                  </button>
                </form>
                <button
                  className="signup-dismiss"
                  type="button"
                  onClick={() => setSignupStep(null)}
                >
                  {t("Not now")}
                </button>
              </>
            ) : (
              <>
                <button
                  className="signup-step-back"
                  type="button"
                  onClick={() => setSignupStep("signup")}
                >
                  <ArrowLeft size={15} /> {t("Back to signup")}
                </button>
                <div className="signup-mark"><CreditCard size={23} /></div>
                <p className="eyebrow">{t("SUBSCRIPTION")}</p>
                <h2 id="signup-title">{t("Subscription")}</h2>
                <p className="signup-intro">{t("A preview of the payment step. No card details are requested.")}</p>
                <div className="demo-plan-card">
                  <span className="demo-plan-icon"><CheckCircle2 size={18} /></span>
                  <span>
                    <strong>{t("NisaShield access")}</strong>
                    <small>{t("Choose a payment method")}</small>
                  </span>
                  <strong className="demo-plan-price">{t("Preview")}</strong>
                </div>
                <fieldset className="payment-methods">
                  <legend>{t("Payment method")}</legend>
                  <label className={`payment-method${paymentMethod === "chapa" ? " selected" : ""}`}>
                    <input
                      type="radio"
                      name="payment-method"
                      value="chapa"
                      checked={paymentMethod === "chapa"}
                      onChange={() => setPaymentMethod("chapa")}
                    />
                    <span className="payment-method-icon chapa-icon"><CreditCard size={19} /></span>
                    <span className="payment-method-copy">
                      <strong>Chapa</strong>
                      <small>{t("Mobile money and cards")}</small>
                    </span>
                    <span className="payment-method-check"><Check size={14} /></span>
                  </label>
                  <label className={`payment-method${paymentMethod === "telebirr" ? " selected" : ""}`}>
                    <input
                      type="radio"
                      name="payment-method"
                      value="telebirr"
                      checked={paymentMethod === "telebirr"}
                      onChange={() => setPaymentMethod("telebirr")}
                    />
                    <span className="payment-method-icon telebirr-icon"><Smartphone size={19} /></span>
                    <span className="payment-method-copy">
                      <strong>Telebirr</strong>
                      <small>{t("Mobile money")}</small>
                    </span>
                    <span className="payment-method-check"><Check size={14} /></span>
                  </label>
                </fieldset>
                <p className="signup-notice">
                  {t("Payment checkout is not connected yet. Nothing will be charged.")}
                </p>
                <button
                  className="button button-dark signup-submit"
                  type="button"
                  onClick={activatePreviewAccess}
                >
                  {t("Continue with")} {paymentMethod === "chapa" ? "Chapa" : "Telebirr"} <ArrowUpRight size={15} />
                </button>
                <button
                  className="signup-dismiss"
                  type="button"
                  onClick={() => setSignupStep(null)}
                >
                  {t("Not now")}
                </button>
              </>
            )}
          </section>
        </div>
      )}

      {activeMatch && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActiveMatch(null);
        }}>
          <section
            className="report-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-title"
          >
            <header className="modal-header">
              <div className="modal-icon"><FileText size={19} /></div>
              <div>
                <p className="eyebrow">YOUR NEXT STEP</p>
                <h2 id="report-title">Prepare a report</h2>
              </div>
              <button className="modal-close" aria-label="Close report" onClick={() => setActiveMatch(null)}><X size={19} /></button>
            </header>
            <div className="modal-match-summary">
              <span className="summary-icon"><Search size={17} /></span>
              <span><strong>{activeMatch.foundOn}</strong><small>{activeMatch.pageUrl}</small></span>
              <span className="summary-confidence">
                {activeMatch.matchType === "full"
                  ? "Full image match"
                  : activeMatch.matchType === "partial"
                    ? "Partial image match"
                    : "Visual match"}
              </span>
            </div>
            <div className="modal-content">
              {reportError && !report ? (
                <p className="inline-error" role="alert"><CircleAlert size={15} />{reportError}</p>
              ) : report ? (
                <>
                  <label className="field-label" htmlFor="report-destination">{report.destinationLabel}</label>
                  <input
                    className="report-input"
                    id="report-destination"
                    type="url"
                    value={report.destination}
                    onChange={(event) => setReport({ ...report, destination: event.target.value })}
                  />
                  <label className="field-label" htmlFor="report-subject">Subject</label>
                  <input
                    className="report-input"
                    id="report-subject"
                    value={report.subject}
                    onChange={(event) => setReport({ ...report, subject: event.target.value })}
                  />
                  <label className="field-label" htmlFor="report-body">Message</label>
                  <textarea
                    className="report-textarea"
                    id="report-body"
                    rows={8}
                    value={report.body}
                    onChange={(event) => setReport({ ...report, body: event.target.value })}
                  />
                  {reportError && <p className="inline-error" role="alert"><CircleAlert size={15} />{reportError}</p>}
                  <p className="no-send-note"><LockKeyhole size={14} /> Nothing is sent from NisaShield AI. You decide what to do next.</p>
                  <div className="modal-actions">
                    <button className="button button-outline copy-button" onClick={copyReport}>
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      {copied ? "Copied" : "Copy text"}
                    </button>
                    <button
                      className="button button-dark sent-button"
                      onClick={() => activeMatch.id.startsWith("demo-match-")
                        ? setActiveMatch(null)
                        : markAsSent()}
                    >
                      <CheckCircle2 size={16} /> {activeMatch.id.startsWith("demo-match-") ? t("Close") : "Mark as sent"}
                    </button>
                  </div>
                  {!activeMatch.id.startsWith("demo-match-") && (
                    <a className="open-destination-link" href={report.destination} target="_blank" rel="noreferrer">
                      Open source page and find its reporting form <ExternalLink size={13} />
                    </a>
                  )}
                </>
              ) : null}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
