// Template gallery data — imported only by the Templates page (code-split).
// Day 2 template gallery placeholders.
// TODO (team): replace each CSS-art placeholder with the real live template demo.
const template = (id, category, categoryName, icon, name, style, line, art, description) => ({
  id, category, categoryName, icon, name, style, line, art, description,
});

export const TEMPLATES = [
  template('golden-vows', 'wedding', 'Wedding', '💍', 'Golden Vows', 'Elegant · gold · serif', 'Amelia & James', 'art-gold', 'A timeless gold-and-cream wedding invitation with a sealed-envelope opening.'),
  template('garden-vows', 'wedding', 'Wedding', '🌿', 'Garden Vows', 'Floral · soft · romantic', 'Together with their families', 'art-garden', 'Soft botanical styling for garden, barn and outdoor wedding celebrations.'),
  template('midnight-vows', 'wedding', 'Wedding', '🌙', 'Midnight Vows', 'Modern · navy · minimal', 'Save the Date', '', 'A modern navy design with clean type and a sparkling countdown.'),
  template('sky-celebration', 'birthday', 'Birthday', '🎂', 'Sky Celebration', 'Bright · playful · confetti', 'You are invited!', 'art-cyan', 'A cheerful birthday design full of colour, balloons and party energy.'),
  template('little-explorer', 'birthday', 'Birthday', '🧭', 'Little Explorer', 'Kids · adventure · cute', 'Join the adventure', 'art-garden', 'A sweet adventure theme for young birthdays and family parties.'),
  template('golden-milestone', 'birthday', 'Birthday', '🥂', 'Golden Milestone', 'Milestone · elegant · gold', 'Cheers to 50 years', 'art-gold', 'An elegant milestone birthday invitation for 30th, 40th, 50th and beyond.'),
  template('winter-wonderland', 'christmas', 'Christmas', '🎄', 'Winter Wonderland', 'Festive · snowy · warm', 'A Christmas gathering', 'art-christmas', 'Warm festive styling for family dinners and Christmas parties.'),
  template('cosy-christmas', 'christmas', 'Christmas', '🕯️', 'Cosy Christmas', 'Classic · red · gold', 'You are warmly invited', 'art-christmas', 'A classic Christmas invitation with candlelight colours and cosy details.'),
  template('office-christmas', 'christmas', 'Christmas', '🎁', 'Office Christmas Party', 'Corporate · festive · fun', 'The Christmas party', '', 'A polished but playful invitation for team celebrations and office parties.'),
  template('midnight-gala', 'new-year', 'New Year', '✨', 'Midnight Gala', 'Sparkling · black tie · countdown', 'Ring in the New Year', '', 'A glamorous New Year invitation with a live countdown to midnight.'),
  template('golden-countdown', 'new-year', 'New Year', '🥂', 'Golden Countdown', 'Gold · glamorous · party', 'Countdown to midnight', 'art-gold', 'Gold sparkle and party details for an unforgettable New Year night.'),
  template('fresh-start', 'new-year', 'New Year', '🎆', 'Fresh Start', 'Bright · modern · fireworks', 'Hello, New Year', 'art-cyan', 'A bright, modern design for New Year gatherings with friends and family.'),
  template('little-cloud', 'baby-shower', 'Baby Shower', '☁️', 'Little Cloud', 'Soft · pastel · sweet', 'A little one is coming', 'art-cyan', 'A gentle pastel invitation to welcome the newest family member.'),
  template('garden-baby', 'baby-shower', 'Baby Shower', '🌸', 'Garden Baby', 'Floral · blush · gentle', 'Join us for a baby shower', 'art-garden', 'Soft florals and warm details for a relaxed baby shower celebration.'),
  template('tiny-celebration', 'baby-shower', 'Baby Shower', '🍼', 'Tiny Celebration', 'Cute · modern · minimal', 'Tiny feet, big joy', 'art-gold', 'A clean, modern baby shower design with sweet illustrated details.'),
  template('executive-gala', 'corporate', 'Corporate', '🏢', 'Executive Gala', 'Premium · navy · formal', 'You are cordially invited', '', 'A formal invitation for galas, awards nights and executive events.'),
  template('product-launch', 'corporate', 'Corporate', '🚀', 'Product Launch', 'Modern · bold · tech', 'The launch event', 'art-cyan', 'A bold, modern invitation for launches, demos and brand events.'),
  template('company-celebration', 'corporate', 'Corporate', '🎉', 'Company Celebration', 'Team · bright · polished', 'Let us celebrate', 'art-garden', 'A polished team-party invitation for milestones and company celebrations.'),
];

