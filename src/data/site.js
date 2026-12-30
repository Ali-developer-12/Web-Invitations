export const SITE_NAME = 'Bytellia';
export const WHATSAPP_NUMBER = '923338054030';
export const CONTACT_EMAIL = 'hello@bytellia.com';

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'templates', label: 'Templates' },
  { id: 'started', label: "Let's Get Started" },
];


export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 25,
    tagline: 'A polished single digital invitation.',
    features: ['One animated invitation', 'Personal event details', 'One shareable invitation link'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 45,
    tagline: 'More detail for a memorable invitation.',
    features: ['Everything in Basic', 'Background music', 'Expanded event information'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 75,
    tagline: 'The most complete Bytellia invitation.',
    features: ['Everything in Standard', 'Photo gallery', 'Venue map and directions'],
  },
];
