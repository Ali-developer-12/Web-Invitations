// Central site data for ADM Invitations.
export const SITE_NAME = 'ADM Invitations';

// TODO: Replace with the real business WhatsApp number (country code + number, digits only).
export const WHATSAPP_NUMBER = '923000000000';

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'templates', label: 'Templates' },
  { id: 'builder', label: 'Create Preview' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'faq', label: 'FAQ' },
];

export const CATEGORIES = [
  {
    id: 'wedding',
    icon: '💍',
    name: 'Wedding',
    blurb: 'Elegant animated suites for the big day — ceremony, reception and RSVP in one link.',
    accent: 'gold',
  },
  {
    id: 'birthday',
    icon: '🎂',
    name: 'Birthday',
    blurb: 'Playful, colourful invitations for kids and milestone birthdays that guests love to open.',
    accent: 'cyan',
  },
  {
    id: 'christmas',
    icon: '🎄',
    name: 'Christmas',
    blurb: 'Warm festive invitations for family gatherings, office parties and holiday dinners.',
    accent: 'indigo',
  },
  {
    id: 'new-year',
    icon: '✨',
    name: 'New Year',
    blurb: 'Sparkling countdown invitations to start the year with everyone you love.',
    accent: 'gold',
  },
  {
    id: 'baby-shower',
    icon: '🍼',
    name: 'Baby Shower',
    blurb: 'Soft, sweet designs to welcome the newest member of the family.',
    accent: 'cyan',
  },
  {
    id: 'corporate',
    icon: '🏢',
    name: 'Corporate',
    blurb: 'Polished invitations for launches, galas, conferences and company celebrations.',
    accent: 'indigo',
  },
];

export const PRICING_PLANS = [
  {
    id: 'essential',
    name: 'Essential',
    price: 29,
    tagline: 'A beautiful animated invitation, ready to share.',
    features: [
      '1 animated invitation page',
      'Your names, date, venue & photos',
      'Countdown timer',
      'WhatsApp share link',
      'Ready in 2 days',
    ],
    featured: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 59,
    tagline: 'The complete package for weddings and parties.',
    features: [
      'Everything in Essential',
      'RSVP form with guest tracking',
      'Background music',
      'Venue map & directions',
      'Photo gallery',
      'Ready in 2 days',
    ],
    featured: true,
  },
  {
    id: 'luxury',
    name: 'Luxury',
    price: 99,
    tagline: 'A fully bespoke, done-for-you experience.',
    features: [
      'Everything in Premium',
      'Custom design made for your event',
      'Multiple events in one link',
      'Personalised guest-name links',
      'Priority support & revisions',
      'Ready in 3 days',
    ],
    featured: false,
  },
];

export const FAQS = [
  {
    q: 'How do guests receive the invitation?',
    a: 'You get one private link. Share it on WhatsApp, email or social media — guests open it in their browser, no app or download needed.',
  },
  {
    q: 'How long does it take to make my invitation?',
    a: 'Essential and Premium invitations are ready within 2 days of receiving your details. Luxury custom designs take up to 3 days.',
  },
  {
    q: 'Can guests RSVP through the invitation?',
    a: 'Yes. Premium and Luxury plans include an RSVP form, and you can see who is coming in one simple list.',
  },
  {
    id: 'how-to-order',
    q: 'How do I order?',
    a: 'Tap a Buy button, fill in a few details, and you will land on our WhatsApp with everything already written. Send us your event details and we start right away.',
  },
  {
    q: 'Can I change details after it is made?',
    a: 'Yes, small changes like time or venue updates are free. Just message us on WhatsApp.',
  },
];