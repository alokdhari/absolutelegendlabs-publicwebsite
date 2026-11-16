Act as an expert Senior Frontend Engineer, UI/UX Designer, and British B2B Copywriter. Build a complete, production-ready, single-page website for "Absolute Legend Labs" (domain: https://absolutelegendlabs.com) using Next.js 14+ (App Router), TypeScript, Tailwind CSS, Lucide React icons, and @next/third-parties for Google Analytics (GA4).

==================================================

1. # BRAND CONTEXT & CORE THEME

- Company Name: Absolute Legend Labs
- Domain: https://absolutelegendlabs.com
- Location: Coulsdon, Surrey, United Kingdom
- Founder: Alok
- Core Theme: "Real People Using AI"
- Strategic Purpose:
  1. Serve as a credible, sharp UK software & AI product studio portfolio when credited in the footer ("Designed & Built by Absolute Legend Labs") of client websites.
  2. Showcase our flagship live product: Absolute Legend (https://absolutelegend.website/) — a 24/7 AI voice receptionist built for UK plumbers, heating engineers, and electricians.
  3. Attract warm referrals and enquiries from local/independent businesses wanting clean websites or practical AI automation.

- Tone of Voice:
  - Grounded, pragmatic, direct, zero-jargon, subtly witty, and distinctly British English (use UK spelling: "specialising", "realised", "modernising", "enquiries").
  - Anti-hype: Explicitly reject sci-fi AI clichés (no glowing blue brains, cyborgs, or buzzword salad). Focus on real people doing real work—tradespeople under sinks, independent shop owners, and local founders.

# ================================================== 2. VISUAL DESIGN & AESTHETIC SYSTEM

- Visual Direction: Modern British Editorial Tech Studio (inspired by Stripe Press, Linear's restraint, and UK independent design studios).
- Color Palette:
  - Primary Background: Warm Alabaster / Off-White (#FAFAF9 / bg-stone-50)
  - Secondary Surface: Pure White (#FFFFFF / bg-white) with subtle 1px borders (border-stone-200)
  - Primary Text: Deep Charcoal (#111827 / text-stone-900)
  - Secondary Text: Muted Slate (#4B5563 / text-stone-600)
  - Primary Accent: Deep Studio Ink (#18181B / bg-zinc-900) with Warm Amber (#D97706 / text-amber-600 / bg-amber-500) highlights for live status indicators and subtle accents.
- Typography:
  - Clean geometric sans-serif (Inter or Plus Jakarta Sans via next/font/google) for headings and body.
  - Monospace font (JetBrains Mono via next/font/google) for small technical tags, status badges, metadata, and URLs.
- Imagery/Graphics: Do NOT use generic stock photos. Build crisp, interactive/styled CSS UI preview cards (e.g., a live SMS lead alert preview for Absolute Legend, clean browser frame mockups) and sharp Lucide icons.

# ================================================== 3. PAGE ARCHITECTURE & EXACT COPY

SECTION A: Sticky Navigation Bar

- Left: Wordmark "Absolute Legend Labs" with a minimal geometric monogram square ("ALL") in zinc-900 with an amber dot.
- Centre (desktop): Smooth-scroll links: "Philosophy", "Selected Work", "Capabilities", "About".
- Right: Solid dark pill/rounded button "Start a Conversation" (scrolls to #contact).
- Mobile: Clean responsive hamburger menu or streamlined mobile header.

SECTION B: Hero Section (Above the Fold)

- Eyebrow badge (monospace): "UK PRODUCT & AI STUDIO • SURREY, UK"
- H1 Headline (large, high-impact, tight tracking):
  "Practical AI & software built for real people."
- Subheadline:
  "Absolute Legend Labs is a UK studio building fast websites, smart automations, and AI tools for people who actually work for a living—without the Silicon Valley jargon."
- CTA Group:
  - Primary Button: "Explore Our Work" (scrolls to #work)
  - Secondary Button: "Get in Touch" (scrolls to #contact)
- Trust / Grounding Micro-strip below CTAs:
  - "Based in Coulsdon, Surrey" • "Zero-faff builds" • "Shipped, not theorised"

SECTION C: The Manifesto — "Real People Using AI" (#philosophy)

- Section Eyebrow: "OUR PHILOSOPHY"
- Section Heading: "Technology should fit around real work—not get in the way."
- Intro paragraph:
  "Most AI companies build tools for people who sit in meetings all day. We build for the plumber under a sink, the independent business owner on their feet, and the local founder who just needs things to work."
- 3-Column Bento Grid:
  1. Card 1 — "Built for the Real World"
     Icon: Hammer or Wrench
     Copy: "Whether it's an AI receptionist answering calls while an engineer is on the tools, or a lightning-fast website that wins local customers, every build solves a tangible everyday headache."
  2. Card 2 — "Zero Faff, Zero Jargon"
     Icon: Sparkles or ShieldCheck
     Copy: "If a customer needs a 40-page manual to use what we built, we failed. We strip away technical bloat in favour of clean design and tools that work out of the box."
  3. Card 3 — "Shipped, Not Theorised"
     Icon: Terminal or Rocket
     Copy: "We don't do endless slide decks or six-month discovery phases. We design, build, test with real users, and put working software into people's hands fast."

SECTION D: Selected Work & Ventures (#work)

- Section Eyebrow: "VENTURES & CLIENT BUILDS"
- Section Heading: "What we’ve built."
- Layout: Featured large showcase card for our flagship venture, followed by a 2-column grid below for client work and R&D.

- FEATURED CARD (Flagship Venture):
  - Status Badge (monospace, green/amber pulse dot): "FLAGSHIP PRODUCT • LIVE"
  - Title: "Absolute Legend"
  - Domain display (monospace): "absolutelegend.website"
  - Tagline: "The 24/7 AI voice receptionist built for UK trades."
  - Description: "Designed for plumbers, heating engineers, and electricians across the UK. Answers missed calls in under two rings with a natural British accent, triages gas and water emergencies, quotes callout fees, and texts full job details straight to the engineer's mobile in 10 seconds—with pay-as-you-go call credits and zero fixed monthly fees."
  - Key Highlights (pills): "Natural UK Voice", "Emergency Triage", "10-Second SMS Alerts", "Pay-As-You-Go Credits"
  - Right-side visual: A sleek, realistic dark-mode UI card showing an incoming call handled and the resulting SMS lead summary sent to a tradesperson's phone (Name, Postcode CR5, Fault, Triage Status).
  - External CTA Link (opens in new tab, tracks GA4 event): "Visit absolutelegend.website ↗" -> href="https://absolutelegend.website/"

- GRID CARD 2 (Client Build Showcase — Modular & Easy to Edit):
  - Include a clear code comment `{/* CLIENT SHOWCASE CARD — Swap details when friend's site goes live */}`
  - Status Badge (monospace): "CLIENT BUILD • WEB & DIGITAL"
  - Title: "Bespoke Business Web Presence"
  - Subtitle: "Custom Design, Development & Deployment"
  - Description: "A clean, mobile-first website engineered from the ground up for speed, clarity, and local search visibility—giving an independent business a sharp digital home without agency bloat."
  - Tags: "Next.js", "Tailwind CSS", "SEO & Analytics"
  - CTA: "Request a Similar Build →" (scrolls to #contact and pre-selects "Website Build" in the form).

- GRID CARD 3 (In the Lab):
  - Status Badge (monospace): "IN THE LAB • R&D"
  - Title: "Small Business Ops & Quote Chasers"
  - Subtitle: "Internal Prototypes & Micro-Tools"
  - Description: "We're actively testing lightweight AI workflows that follow up on unaccepted quotes, automate repetitive admin, and save UK small businesses hours every week."
  - Tags: "Voice & SMS AI", "Workflow Automation", "UK SMEs"
  - CTA: "Got a problem worth automating? Tell us →" (scrolls to #contact).

SECTION E: Capabilities Strip (#capabilities)

- Section Eyebrow: "WHAT WE DO"
- Section Heading: "Focused capabilities. No agency fluff."
- 3 Clean Horizontal Rows or Cards:
  1. "01 / AI Voice & Receptionist Agents" — Custom-trained British AI phone assistants that answer enquiries, qualify leads, and book or text job details 24/7.
  2. "02 / Fast, Modern Websites" — High-converting, mobile-first websites designed, written, and deployed cleanly for founders and independent businesses.
  3. "03 / Practical Workflow Automation" — Connecting forms, SMS, WhatsApp, calendars, and CRMs so repetitive admin runs quietly in the background.

SECTION F: About the Founder (#about)

- Clean, warm editorial card layout:
- Eyebrow: "BEHIND THE LAB"
- Headline: "Built in Surrey by real people."
- Copy:
  "Hi, I’m Alok—a software builder based in Coulsdon, Surrey. I started Absolute Legend Labs with a simple belief: AI shouldn't just be a toy for tech insiders. Whether I'm building an AI receptionist for a local heating engineer or crafting a fast, credible website for a founder launching something new, everything out of this studio is built to be genuinely useful, reliable, and easy to understand."
- Signature block: "Alok — Founder, Absolute Legend Labs • Coulsdon, Surrey, UK"

SECTION G: Contact & Enquiry Section (#contact)

- Two-column layout:
  - Left column:
    - Headline: "Got an idea, or need a site built?"
    - Copy: "Whether you've seen our 'Built by Absolute Legend Labs' tag on a site you like, want to discuss an AI workflow, or just want to say hello—drop a note below."
    - Direct email copy-to-clipboard button: "hello@absolutelegendlabs.com" (with "Copied!" state feedback).
    - Location note: "Coulsdon, Surrey • Working with clients across the UK"
  - Right column:
    - Clean, interactive contact form with validation and instant state feedback:
      - Name (input)
      - Email (input)
      - What are you looking for? (Select dropdown: "A Website Build", "AI Receptionist / Automation", "Partnership / General Enquiry")
      - Message (textarea)
      - Submit Button: "Send Message"
      - On submit: Show a polished confirmation state ("Thanks! Your message is ready—opening your email client or logged for Alok") AND provide a fallback `mailto:hello@absolutelegendlabs.com` link pre-populated with their form inputs so it works out of the box even before connecting a backend API.

SECTION H: Footer

- Clean, grounded studio footer:
  - Left: "Absolute Legend Labs" + "© 2026 Absolute Legend Labs. Coulsdon, Surrey, UK."
  - Right: Links to "Absolute Legend (Flagship)" (https://absolutelegend.website/), "Philosophy", "Work", "Contact".

# ================================================== 4. TECHNICAL & SEO REQUIREMENTS

1. File Structure:
   - `src/app/layout.tsx`: Configure `Inter` and `JetBrains_Mono` from `next/font/google`, comprehensive UK metadata (title, description, OpenGraph, canonical URL `https://absolutelegendlabs.com`), and `<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />` from `@next/third-parties/google`.
   - `src/app/page.tsx`: Complete, responsive, interactive page with clean state management (mobile nav toggle, contact form state + dropdown pre-selection from work cards, email copy-to-clipboard, and GA4 custom event tracking on outbound clicks to `https://absolutelegend.website/` and contact submissions).
   - Provide `.env.example` snippet showing `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`.
2. Responsiveness & Accessibility:
   - Mobile-first design, crisp contrast ratios, semantic HTML (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), focus states, and smooth scrolling.
3. Output Format:
   - Output the complete, runnable code for `src/app/layout.tsx`, `src/app/page.tsx`, and any small helper components cleanly without placeholders or `// TODO` omissions.
