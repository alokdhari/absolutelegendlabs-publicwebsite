# Absolute Legend Labs

A single-page Next.js studio website, ready to deploy on Vercel.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build`, `npm run typecheck`, and `npm run lint` to validate production changes.

## Deploy to Vercel

Import the project into Vercel and use the automatically detected Next.js settings. The build command is `npm run build`; leave the output directory at Vercel's default. The `public` folder is for static assets served from the site root, not the generated build output. Vercel handles the Next.js build output automatically. The canonical and Open Graph URLs are configured for `https://absolutelegendlabs.com`; update them in `src/app/layout.tsx` if the production domain changes.

To enable optional Google Analytics, set `NEXT_PUBLIC_GA_ID` to your GA4 measurement ID in Vercel's environment variables (or copy `.env.example` to `.env.local` locally). Analytics is loaded only after a visitor accepts the analytics cookie prompt; visitors can change their choice through the footer. Outbound product links and contact form handoffs are tracked only with consent. No form contents are sent to analytics.

The contact form opens a pre-filled email in the visitor's mail application. It does not send or store a message itself; the visitor must send the email. The confirmation includes a fallback link if the mail application does not open.
