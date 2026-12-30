# Bytellia Digital Invitations

Bytellia's animated and 3D digital invitation product for weddings, birthdays,
baby showers, Christmas, New Year, parties and corporate events.

## Tech

- React.js + Vite
- Plain CSS with keyframe animations and IntersectionObserver scroll reveals
- No heavy libraries, no external images or CSS/SVG decoration dependencies

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Personalizing an invitation

The invitation preview route is `#/invite?template=<template-id>`. It shows
clearly labeled sample details until Bytellia prepares a personalized link.
Customers send their event details to Bytellia on WhatsApp; there is no public
invitation editor. Prepared links can include URL-encoded `host`, `event`,
`date`, `time`, `venue`, `address`, and `message` values. The invitation route
is a shareable preview, not an additional main navigation page.

Existing standalone invitation files in `public/templates` remain separate
from the new data-driven previews.

