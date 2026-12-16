// Pricing page data — imported only by the Pricing page (code-split).
export const PLAN_COMPARISON = [
  { feature: 'Animated invitation page', essential: true, premium: true, luxury: true },
  { feature: 'Names, date, venue & photos', essential: true, premium: true, luxury: true },
  { feature: 'Countdown timer', essential: true, premium: true, luxury: true },
  { feature: 'WhatsApp share link', essential: true, premium: true, luxury: true },
  { feature: 'RSVP form & guest tracking', essential: false, premium: true, luxury: true },
  { feature: 'Background music', essential: false, premium: true, luxury: true },
  { feature: 'Venue map & directions', essential: false, premium: true, luxury: true },
  { feature: 'Photo gallery', essential: false, premium: true, luxury: true },
  { feature: 'Multiple events in one link', essential: false, premium: false, luxury: true },
  { feature: 'Personalised guest-name links', essential: false, premium: false, luxury: true },
  { feature: 'Fully custom design', essential: false, premium: false, luxury: true },
  { feature: 'Delivery time', essential: '2 days', premium: '2 days', luxury: '3 days' },
  { feature: 'Revisions', essential: '1 round', premium: '2 rounds', luxury: 'Priority' },
];

// TODO (team): confirm add-on prices before launch.
export const ADD_ONS = [
  {
    id: 'extra-function',
    icon: '🗓️',
    name: 'Extra function',
    description: 'Add another event — Mehndi, reception, after-party or a second venue — to the same link.',
    price: '+$15 TODO',
  },
  {
    id: 'custom-design',
    icon: '🎨',
    name: 'Custom design',
    description: 'A one-of-one design built around your colours, theme, outfit or venue.',
    price: '+$39 TODO',
  },
  {
    id: 'rush-delivery',
    icon: '⚡',
    name: 'Rush delivery',
    description: 'Need it fast? Priority design and delivery for last-minute celebrations.',
    price: '+$19 TODO',
  },
];
