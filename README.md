# Web Invitations

A standalone website for animated digital invitations — weddings, birthdays,
baby showers, Christmas, New Year, parties and corporate events. Target
market: UK, USA and other English-speaking countries.

Guests open one beautiful animated link — envelope opening, countdown,
event details and RSVP — and share it easily on WhatsApp. Customers see a
free watermarked sample preview first and only pay when they love it.

## Features

- **Home** — cinematic hero with fanned invitation cards, mouse 3D tilt,
  falling petals, occasions marquee, category cards, steps, pricing teaser.
- **Templates** — gallery with category filters, live search and
  WhatsApp ordering per style.
- **Create Preview (builder)** — enter names, date, venue and message;
  watch a live animated envelope invitation build itself, with a tiled
  SAMPLE watermark, 4 colour themes, 4 font styles and a countdown.
  Order button sends all details to WhatsApp.
- **Pricing** — three plans (Essential $29, Premium $59, Luxury $99),
  priced per invitation, not per guest. Buy opens a short order form,
  then hands off to WhatsApp with the details filled in.
- **How It Works** — 4 steps, one-link-many-functions, demo RSVP form.
- **FAQ** — categories, search, accessible accordion.
- Privacy, Terms and a real 404 page. Shareable hash links for every page
  (`/#/pricing`, `/#/builder`, `/#/templates?category=wedding`).

## Tech

- React.js + Vite, plain CSS (no heavy libraries)
- No external fonts or images — CSS/SVG decoration only, fast loading
- Code-split pages: visitors download only the page they open
- Mobile-first, 60fps transform/opacity animations,
  `prefers-reduced-motion` respected

## Run locally

```bash
npm install
npm run dev
```

Production build and preview:

```bash
npm run build
npm run preview
```

## Project structure

```
index.html            Meta, Open Graph, structured data
public/               favicon.svg, robots.txt, sitemap.xml, site.webmanifest
src/
  App.jsx             Hash routing, page meta, error boundary, mobile CTA bar
  index.css           Full design system (navy, champagne gold, ivory)
  components/         Navbar, Footer, LogoMark, OrderModal, PlanCard,
                      FaqAccordion, Reveal, ErrorBoundary
  data/               site.js (nav, categories, plans, WhatsApp number),
                      templates.js, pricing.js, faq.js
  pages/              Home, Templates, Builder, Pricing, HowItWorks,
                      Faq, Legal, NotFound
```

## Brand

- Deep navy `#0B1226`, champagne gold `#C9A227`, soft ivory backgrounds,
  indigo `#4F46E5` and cyan `#06B6D4` as light accents.
- Elegant serif headings (system serif stack), gold hairline dividers,
  envelope-and-wax-seal logo mark.

## Placeholders / TODO before launch

- [ ] Replace the placeholder WhatsApp number in `src/data/site.js`
      (`WHATSAPP_NUMBER`, currently `923000000000`) with the real business
      number. Every Buy / order / preview button uses this one constant.
- [ ] Add real invitation template designs/demos; gallery cards are
      CSS-art placeholders until the team supplies live demos.
- [ ] Confirm add-on prices in `src/data/pricing.js`.
- [ ] Confirm the free-preview / pay-when-happy policy wording and the
      exact payment method answer in `src/data/faq.js`.
- [ ] Add real testimonials and stats once orders are delivered
      (nothing unverified is shown today).
- [ ] Add a real `og:image` (1200×630) in `index.html` for WhatsApp
      share previews; rename the file whenever the artwork changes.
- [ ] Confirm the launch domain and replace the placeholder
      `webinvitations.example` in `index.html` (canonical/OG/JSON-LD),
      `public/robots.txt` and `public/sitemap.xml`.
- [ ] Have the Privacy and Terms pages (`src/pages/Legal.jsx`) reviewed;
      add the legal business name and a contact email.

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
3. Build command: `npm run build` · Output directory: `dist`.
4. Add the custom domain in the Pages project settings and point the DNS
   record as Cloudflare instructs; then update the placeholder domain
   listed above to match.
5. After deploy, test on a real phone inside WhatsApp's in-app browser:
   builder preview, envelope tap, Buy modal and WhatsApp handoff.
