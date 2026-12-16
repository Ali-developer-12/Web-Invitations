// FAQ page data — imported only by the FAQ page (code-split).
// Honest answers only. Items marked TODO must be confirmed by the team
// before launch (payment method, exact revision policy, support hours).
export const FAQ_CATEGORIES = [
  { id: 'ordering', label: 'Ordering' },
  { id: 'preview-payment', label: 'Preview & Payment' },
  { id: 'rsvp-guests', label: 'RSVP & Guests' },
  { id: 'changes-support', label: 'Changes & Support' },
];

export const FAQ_ITEMS = [
  {
    category: 'ordering',
    q: 'How do I order an invitation?',
    a: 'Choose a plan on the Pricing page, tap Buy, fill in a few details, and you will land on our WhatsApp with everything already written. You can also build a free sample preview first on the Create Preview page and order that exact style.',
  },
  {
    category: 'ordering',
    q: 'What details do you need from me?',
    a: 'Names, event date and time, venue and city, and any message you want on the card. Photos and music are optional extras on Premium and Luxury plans. If you are not sure about something, send what you have — we will ask for the rest on WhatsApp.',
  },
  {
    category: 'ordering',
    q: 'How long does my invitation take?',
    a: 'Essential and Premium invitations are ready within 2 days of receiving your details. Luxury custom designs take up to 3 days. Need it sooner? Ask about rush delivery when you order.',
  },
  {
    category: 'ordering',
    q: 'Which occasions can you make invitations for?',
    a: 'Weddings (including Mehndi, Nikah and Walima), birthdays, baby showers, Christmas, New Year, engagement parties and corporate events. If your occasion is not listed, message us — most celebrations work beautifully as an animated link.',
  },
  {
    category: 'preview-payment',
    q: 'Can I see my invitation before I pay?',
    a: 'Yes. We prepare a preview with your real details first, with a small SAMPLE watermark on it. Check the names, date and design, ask for tweaks, and only pay when you are happy to share it. The watermark is removed from your final link.',
  },
  {
    category: 'preview-payment',
    q: 'Is the price per guest or per invitation?',
    a: 'Per invitation, always. Invite 20 guests or 500 — the price stays the same, and there are no printing or postage costs.',
  },
  {
    category: 'preview-payment',
    q: 'How do I pay?',
    // TODO (team): confirm the exact payment method(s) and replace this answer before launch.
    a: 'Payment is arranged with our team on WhatsApp once you approve your preview. Message us and we will confirm the payment option for your country before any work is finalised.',
  },
  {
    category: 'preview-payment',
    q: 'Why does the free preview have a watermark?',
    a: 'The diagonal SAMPLE watermark protects the design while you check it, so the preview cannot be shared as a finished invitation. Your paid invitation link has no watermark at all.',
  },
  {
    category: 'rsvp-guests',
    q: 'How do guests receive the invitation?',
    a: 'You get one private link. Share it on WhatsApp, email or social media. Guests tap the link, open the envelope animation, and see everything — no app, no download, no login.',
  },
  {
    category: 'rsvp-guests',
    q: 'Can guests RSVP through the invitation?',
    a: 'Yes. Premium and Luxury plans include an RSVP form, and you see who is coming, and how many guests they are bringing, in one simple list.',
  },
  {
    category: 'rsvp-guests',
    q: 'Can one link cover several functions?',
    a: 'Yes. The Luxury plan puts every function — for example Mehndi, Nikah and Walima — inside one link, each with its own date, time and venue, so guests never lose the details in a chat thread.',
  },
  {
    category: 'rsvp-guests',
    q: 'Will older relatives manage to open it?',
    a: 'Yes. If they can open a photo on WhatsApp, they can open this. The envelope clearly says "Tap to open", text is large and readable, and there is nothing to install or sign into.',
  },
  {
    category: 'changes-support',
    q: 'I spotted a mistake after sending. What now?',
    a: 'Message us on WhatsApp with the correction and we fix it on the same link. Guests keep the link they already have and see the updated details next time they open it — no need to resend anything.',
  },
  {
    category: 'changes-support',
    q: 'Can I change the date or venue later?',
    a: 'Yes. Small changes like time, date or venue updates are included. Bigger redesigns after approval may need a small extra fee, which we will always confirm with you first.',
  },
  {
    category: 'changes-support',
    q: 'Can I add my own photos and music?',
    a: 'Yes, on Premium and Luxury plans. Send your favourite photos and song on WhatsApp and we will weave them into the invitation so the music plays as the envelope opens.',
  },
  {
    category: 'changes-support',
    q: 'How do I contact you if I need help?',
    a: 'WhatsApp is the fastest way to reach us — tap any WhatsApp button on this site. A real person from our small team replies and helps you from first preview to final link.',
  },
];
