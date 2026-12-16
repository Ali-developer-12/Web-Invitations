# Bytellia Invitations

Professional animated digital invitations for weddings, birthdays, baby showers,
Christmas, New Year, parties and corporate events. Target market: UK, USA and
other English-speaking countries. A Bytellia (bytellia.com) product.

Guests open one beautiful animated link — envelope opening, music, countdown,
venue map and RSVP — and share it easily on WhatsApp.

## Tech

- React.js + Vite
- Plain CSS with keyframe animations and IntersectionObserver scroll reveals
- No heavy libraries, no external images (CSS/SVG decoration only) — fast loading

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## 3-day build plan

- **Day 1 (done):** Project setup, theme, navbar/footer, animated home page.
- **Day 2 (done):** Templates gallery (filters + search), Pricing page
  (3 plans, comparison table, add-ons), How It Works page (4 steps, demo
  RSVP form, one-link-many-functions), code-split pages, UX/performance pass.
- **Day 3 (done):** FAQ page (categories + search), Create Preview builder
  (live animated envelope invitation with tiled SAMPLE watermark, 4 themes,
  4 font styles, countdown, WhatsApp order with all details), order modal
  on Buy buttons (short form → WhatsApp message), final mobile /
  accessibility / performance pass.

## Team TODO (before launch)

- [ ] Add real invitation template designs/demos (placeholders are marked
      "Template coming soon — team to add" in the UI).
- [ ] Replace the placeholder WhatsApp number in `src/data/site.js`
      (`WHATSAPP_NUMBER`, currently `923000000000`) with the real business
      number. Every Buy / order / preview button uses this one constant.
- [ ] Confirm add-on prices (`ADD_ONS` in `src/data/pricing.js` — currently
      marked TODO in the UI).
- [ ] Confirm the free-preview / pay-when-happy policy wording on the
      Pricing and FAQ pages, and the exact payment method answer in
      `src/data/faq.js`.
- [ ] Replace placeholder testimonials with real customer reviews once
      available; add real stats once the first orders are delivered.
- [ ] Add a real `og:image` (1200×630) in `index.html` for WhatsApp share
      previews; rename the file whenever the artwork changes.

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
3. Build command: `npm run build` · Output directory: `dist`.
4. Add the custom domain (e.g. `invitations.bytellia.com`) in the Pages
   project settings and point the DNS record as Cloudflare instructs.
5. After deploy, test on a real phone inside WhatsApp's in-app browser:
   builder preview, envelope tap, Buy modal and WhatsApp handoff.

## Brand

- Deep navy `#0B1226`, indigo `#4F46E5`, cyan `#06B6D4`, white,
  elegant gold accent `#C9A227` for wedding touches.
