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
- **Day 3:** FAQ page, order flow polish (Buy → WhatsApp with details),
  final responsive/accessibility pass, deploy.

## Team TODO

- [ ] Add real invitation template designs/demos (placeholders are marked
      "Template coming soon — team to add" in the UI).
- [ ] Replace the placeholder WhatsApp number in `src/data/site.js`
      (`WHATSAPP_NUMBER`) with the real business number.
- [ ] Replace placeholder testimonials with real customer reviews once available.
- [ ] Add real stats once the first orders are delivered.
- [ ] Confirm add-on prices in `src/data/site.js` (`ADD_ONS` in `src/data/pricing.js` — currently
      marked TODO in the UI).
- [ ] Confirm the free-preview / pay-when-happy policy wording on the
      Pricing page before launch.

## Brand

- Deep navy `#0B1226`, indigo `#4F46E5`, cyan `#06B6D4`, white,
  elegant gold accent `#C9A227` for wedding touches.
