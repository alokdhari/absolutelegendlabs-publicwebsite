"use client";

import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Hammer,
  Menu,
  MessageSquareText,
  PhoneIncoming,
  Rocket,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useState, useSyncExternalStore, type FormEvent } from "react";

const emailAddress = "hello@absolutelegendlabs.com";
const schedulingUrl = "https://calendar.app.google/xhmZiV9XzXqyaPYj6";
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const consentKey = "all-analytics-consent";
const navLinks = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Selected Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "About", href: "#about" },
];

function subscribeToConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("analytics-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("analytics-consent-change", callback);
  };
}

function getConsent() {
  return localStorage.getItem(consentKey);
}

function trackEvent(event: string, value: string) {
  if (gaId && getConsent() === "accepted") {
    sendGAEvent("event", event, { event_category: "engagement", event_label: value });
  }
}

function AnalyticsConsent() {
  const consent = useSyncExternalStore(subscribeToConsent, getConsent, () => null);

  function choose(value: "accepted" | "rejected") {
    localStorage.setItem(consentKey, value);
    window.dispatchEvent(new Event("analytics-consent-change"));
  }

  if (!gaId) return null;

  return (
    <>
      {consent === "accepted" && <GoogleAnalytics gaId={gaId} />}
      {consent === null && (
        <aside className="cookie-banner" aria-label="Analytics cookie choice">
          <div>
            <strong>Your cookie choice</strong>
            <p>We use optional Google Analytics cookies to understand how people use this site. No analytics cookies are used unless you accept.</p>
          </div>
          <div className="cookie-actions">
            <button className="button button-dark" onClick={() => choose("accepted")}>Accept analytics</button>
            <button className="button button-outline" onClick={() => choose("rejected")}>Reject</button>
          </div>
        </aside>
      )}
    </>
  );
}

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="Absolute Legend Labs home">
      <span className="logo-mark">ALL<span /></span>
      <span>absolute<span className="wordmark-light">legend</span><span className="wordmark-labs">labs</span></span>
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`eyebrow${light ? " eyebrow-light" : ""}`}><span className="eyebrow-dot" />{children}</div>;
}

function LeadPreview() {
  return (
    <div className="preview-scene" aria-label="Illustration of an AI receptionist capturing a lead">
      <div className="sunburst" aria-hidden="true" />
      <div className="preview-card">
        <div className="preview-top"><span className="preview-logo">AL</span><span>INCOMING LEAD <b>JUST NOW</b></span></div>
        <div className="preview-title"><span className="preview-icon"><PhoneIncoming size={20} /></span><div><strong>New boiler emergency</strong><small>Captured by your AI receptionist</small></div></div>
        <div className="preview-grid">
          <div><small>CALLER</small><strong>Sarah Mitchell</strong></div>
          <div><small>POSTCODE</small><strong>CR5</strong></div>
          <div><small>FAULT</small><strong>Boiler leaking</strong></div>
          <div><small>TRIAGE</small><strong><span className="status-dot" />Priority</strong></div>
        </div>
        <div className="preview-bottom"><MessageSquareText size={17} /><span>Job details sent by SMS</span><Check size={16} /></div>
      </div>
      <div className="floating-note"><span>↗</span><div><strong>One less missed job</strong><small>while you were on the tools</small></div></div>
      <div className="preview-caption"><span>✦</span> REAL PROBLEMS. USEFUL SOFTWARE.</div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState("A Website Build");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [mailLink, setMailLink] = useState("");
  const [formError, setFormError] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
      setCopied(false);
    }
  }

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setFormError("Please enter your name, email and a message before continuing.");
      return;
    }
    setFormError("");
    const subject = encodeURIComponent(`${service} enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nLooking for: ${service}\n\n${message}`);
    const link = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setMailLink(link);
    trackEvent("contact_submission", service);
    window.location.href = link;
  }

  function selectWebsite() {
    setService("A Website Build");
    setMailLink("");
  }

  return (
    <div id="top">
      <div className="top-strip"><span>INDEPENDENT BY DESIGN</span><span>Websites for small businesses. Built in Surrey.</span><a href={schedulingUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("schedule_click", "website_chat")}>Book a Website Chat <ArrowUpRight size={13} /></a></div>
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <Wordmark />
          <div className="desktop-nav">{navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
          <a className="button button-dark nav-cta" href="#contact">Start a Conversation <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu">{menuOpen ? <X /> : <Menu />}</button>
        </nav>
        {menuOpen && <div id="mobile-menu" className="mobile-menu">{navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>Start a Conversation <ArrowUpRight size={16} /></a></div>}
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <Eyebrow>UK PRODUCT &amp; AI STUDIO <span className="eyebrow-separator">•</span> SURREY, UK</Eyebrow>
            <h1>Practical AI &amp; software built for <em>real people.</em></h1>
            <p className="hero-intro">Absolute Legend Labs is a UK studio building fast websites, smart automations, and AI tools for people who actually work for a living—without the Silicon Valley jargon.</p>
            <div className="hero-actions"><a className="button button-yellow" href="#work">Explore Our Work <ArrowDown size={16} /></a><a className="text-link" href="#contact">Get in Touch <ArrowUpRight size={16} /></a></div>
            <div className="trust-strip"><span>Based in Coulsdon, Surrey</span><span>Zero-faff builds</span><span>Shipped, not theorised</span></div>
          </div>
          <LeadPreview />
        </section>

        <section id="philosophy" className="section philosophy">
          <div className="container">
            <div className="section-heading heading-split"><div><Eyebrow>OUR PHILOSOPHY</Eyebrow><h2>Technology should fit around real work<span className="coral">—not get in the way.</span></h2></div><p>Most AI companies build tools for people who sit in meetings all day. We build for the plumber under a sink, the independent business owner on their feet, and the local founder who just needs things to work.</p></div>
            <div className="philosophy-grid">
              <article className="principle"><div className="principle-top"><span className="icon-box"><Hammer size={21} /></span><span>01 / THE APPROACH</span></div><h3>Built for the<br />real world.</h3><p>Whether it&apos;s an AI receptionist answering calls while an engineer is on the tools, or a lightning-fast website that wins local customers, every build solves a tangible everyday headache.</p></article>
              <article className="principle"><div className="principle-top"><span className="icon-box coral-box"><ShieldCheck size={21} /></span><span>02 / THE PROMISE</span></div><h3>Zero faff.<br />Zero jargon.</h3><p>If a customer needs a 40-page manual to use what we built, we failed. We strip away technical bloat in favour of clean design and tools that work out of the box.</p></article>
              <article className="principle"><div className="principle-top"><span className="icon-box yellow-box"><Rocket size={21} /></span><span>03 / THE RESULT</span></div><h3>Shipped, not<br />theorised.</h3><p>We don&apos;t do endless slide decks or six-month discovery phases. We design, build, test with real users, and put working software into people&apos;s hands fast.</p></article>
            </div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-heading work-heading"><div><Eyebrow>VENTURES &amp; CLIENT BUILDS</Eyebrow><h2>What we&apos;ve built<span className="coral">.</span></h2></div><p>Good ideas are nice.<br />Working ones are better.</p></div>
            <article className="featured">
              <div className="featured-copy"><div className="card-label"><span className="status-dot" /> FLAGSHIP PRODUCT <span>•</span> LIVE</div><h3>Absolute<br />Legend<span>.</span></h3><div className="domain">absolutelegend.website <ArrowUpRight size={13} /></div><p className="featured-lead">The 24/7 AI voice receptionist built for UK trades.</p><p>Designed for plumbers, heating engineers, and electricians across the UK. Answers missed calls with a natural British voice, triages gas and water emergencies, quotes callout fees, and texts job details to the engineer&apos;s mobile in under 10 seconds. Pay-as-you-go credits, with no fixed monthly fees.</p><div className="tags"><span>Natural UK Voice</span><span>Emergency Triage</span><span>10-Second SMS Alerts</span><span>Pay-As-You-Go Credits</span></div><a className="button button-yellow" href="https://absolutelegend.website/" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("outbound_click", "absolutelegend.website")}>Visit absolutelegend.website <ArrowUpRight size={16} /></a></div>
              <div className="featured-visual"><LeadPreview /></div>
            </article>
            <div className="work-grid">
              {/* CLIENT SHOWCASE CARD — Swap details when friend's site goes live */}
              <article className="work-card"><div className="card-label">CLIENT BUILD <span>•</span> WEB &amp; DIGITAL</div><div className="work-card-icon"><ArrowUpRight size={22} /></div><h3>Bespoke Business<br />Web Presence</h3><div className="work-subtitle">Custom Design, Development &amp; Deployment</div><p>A clean, mobile-first website engineered from the ground up for speed, clarity, and local search visibility—giving an independent business a sharp digital home without agency bloat.</p><div className="tags light-tags"><span>Next.js</span><span>Tailwind CSS</span><span>SEO &amp; Analytics</span></div><a href="#contact" onClick={selectWebsite} className="card-link">Request a Similar Build <ArrowRight size={16} /></a></article>
              <article className="work-card lab-card"><div className="card-label">IN THE LAB <span>•</span> R&amp;D</div><div className="work-card-icon"><Sparkles size={22} /></div><h3>Small Business Ops<br />&amp; Quote Chasers</h3><div className="work-subtitle">Internal Prototypes &amp; Micro-Tools</div><p>We&apos;re actively testing lightweight AI workflows that follow up on unaccepted quotes, automate repetitive admin, and save UK small businesses hours every week.</p><div className="tags light-tags"><span>Voice &amp; SMS AI</span><span>Workflow Automation</span><span>UK SMEs</span></div><a href="#contact" className="card-link">Got a problem worth automating? Tell us <ArrowRight size={16} /></a></article>
            </div>
          </div>
        </section>

        <section id="capabilities" className="section capabilities">
          <div className="container capabilities-layout"><div><Eyebrow>WHAT WE DO</Eyebrow><h2>Focused capabilities.<br /><span className="coral">No agency fluff.</span></h2><p className="capabilities-intro">A small studio with a practical toolkit. Here&apos;s where we can help.</p></div><div className="capability-list">
            <article><span>01 /</span><div><h3>AI Voice &amp; Receptionist Agents</h3><p>Custom-trained British AI phone assistants that answer enquiries, qualify leads, and book or text job details 24/7.</p></div><ArrowUpRight size={20} /></article>
            <article><span>02 /</span><div><h3>Fast, Modern Websites</h3><p>High-converting, mobile-first websites designed, written, and deployed cleanly for founders and independent businesses.</p></div><ArrowUpRight size={20} /></article>
            <article><span>03 /</span><div><h3>Practical Workflow Automation</h3><p>Connecting forms, SMS, WhatsApp, calendars, and CRMs so repetitive admin runs quietly in the background.</p></div><ArrowUpRight size={20} /></article>
          </div></div>
        </section>

        <section id="about" className="section about-section"><div className="container about-card"><div className="about-heading"><Eyebrow>BEHIND THE LAB</Eyebrow><h2>Built in Surrey by <span className="coral">real people.</span></h2><div className="about-stamp">REAL PEOPLE<br /><span>✳</span><br />REAL WORK</div></div><div className="about-copy"><p>Hi, I&apos;m Alok—a software builder based in Coulsdon, Surrey. I started Absolute Legend Labs with a simple belief: AI shouldn&apos;t just be a toy for tech insiders.</p><p>Whether I&apos;m building an AI receptionist for a local heating engineer or crafting a fast, credible website for a founder launching something new, everything out of this studio is built to be genuinely useful, reliable, and easy to understand.</p><div className="signature"><strong>Alok</strong><span>FOUNDER, ABSOLUTE LEGEND LABS<br />COULSDON, SURREY, UK</span></div></div></div></section>

        <section id="contact" className="section contact-section"><div className="container contact-layout"><div className="contact-copy"><Eyebrow light>LET&apos;S TALK</Eyebrow><h2>Got an idea, or need a site <span>built?</span></h2><p>Whether you&apos;ve seen our &apos;Built by Absolute Legend Labs&apos; tag on a site you like, want to discuss an AI workflow, or just want to say hello—drop a note below.</p><button className="email-button" onClick={copyEmail}>{emailAddress} {copied ? <Check size={17} /> : <Copy size={17} />}</button><div className="copy-feedback" role="status">{copied ? "Copied!" : copyError ? "Couldn’t copy. You can email us using the link below." : "\u00a0"}</div><a className="email-fallback" href={`mailto:${emailAddress}`}>Open email instead <ArrowUpRight size={14} /></a><div className="location-note">COULSDON, SURREY <span>•</span> WORKING WITH CLIENTS ACROSS THE UK</div></div>
          <div className="form-card">{mailLink ? <div className="success-state" role="status"><CheckCircle2 size={36} /><h3>Your message is ready.</h3><p>Thanks! Your email client should open with your enquiry. Please send it from there; it hasn&apos;t been sent yet.</p><a className="button button-dark" href={mailLink}>Open your email again <ArrowUpRight size={16} /></a><button className="start-again" onClick={() => setMailLink("")}>Start another message</button></div> : <form onSubmit={submitEnquiry}><div className="form-heading"><span>THE FIRST STEP</span><span>01 / 01</span></div><h3>Tell us a little more.</h3><div className="form-row"><label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label><label>Email<input name="email" type="email" autoComplete="email" placeholder="you@business.co.uk" required /></label></div><label>What are you looking for?<select name="service" value={service} onChange={(event) => setService(event.target.value)}><option>A Website Build</option><option>AI Receptionist / Automation</option><option>Partnership / General Enquiry</option></select></label><label>Message<textarea name="message" rows={4} placeholder="A few details about what you have in mind..." required /></label>{formError && <p className="form-error" role="alert">{formError}</p>}<button className="button button-dark submit-button" type="submit">Send Message <ArrowUpRight size={16} /></button><p className="form-note">This opens your email app so you can send your enquiry directly.</p></form>}</div>
        </div></section>
      </main>
      <footer className="footer"><div className="container footer-main"><div><Wordmark /><p>Useful things, built for real people.</p></div><div className="footer-links"><a href="https://absolutelegend.website/" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("outbound_click", "absolutelegend.website")}>Absolute Legend (Flagship) <ArrowUpRight size={14} /></a><a href="#philosophy">Philosophy</a><a href="#work">Work</a><a href="#contact">Contact</a>{gaId && <button onClick={() => { localStorage.removeItem(consentKey); window.location.reload(); }}>Cookie settings</button>}</div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Absolute Legend Labs. Coulsdon, Surrey, UK.</span><span>REAL PEOPLE USING AI <span className="coral">✳</span></span></div></footer>
      <AnalyticsConsent />
    </div>
  );
}
