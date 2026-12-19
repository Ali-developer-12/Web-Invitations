// Template gallery data — imported only by the Templates page (code-split).
// Real templates live in public/templates/ — demo is the live preview file.
const template = (id, category, categoryName, icon, name, style, line, art, description, demo = '') => ({
  id, category, categoryName, icon, name, style, line, art, description, demo,
});

export const TEMPLATES = [
  // Wedding — real templates
  template('royal-burgundy', 'wedding', 'Wedding', '💍', 'Royal Burgundy', 'Royal · burgundy · gold', 'Ayesha & Ahmed', 'art-gold', 'A rich burgundy and gold wedding invitation with envelope opening, music and countdown.', '/templates/wedding/01-royal-burgundy.html'),
  template('emerald-nikah', 'wedding', 'Wedding', '🌿', 'Emerald Nikah', 'Emerald · nikah · elegant', 'Together with their families', 'art-garden', 'Deep emerald styling made for Nikah and Walima celebrations.', '/templates/wedding/02-emerald-nikah.html'),
  template('midnight-navy', 'wedding', 'Wedding', '🌙', 'Midnight Navy', 'Modern · navy · minimal', 'Save the Date', '', 'A modern navy design with clean type and a sparkling countdown.', '/templates/wedding/03-midnight-navy.html'),
  template('blush-garden', 'wedding', 'Wedding', '🌸', 'Blush Garden', 'Floral · blush · romantic', 'Together with their families', 'art-garden', 'Soft blush florals for garden and outdoor wedding celebrations.', '/templates/wedding/04-blush-garden.html'),

  // Birthday — placeholders, templates coming soon
  template('sky-celebration', 'birthday', 'Birthday', '🎂', 'Sky Celebration', 'Bright · playful · confetti', 'You are invited!', 'art-cyan', 'A cheerful birthday design full of colour, balloons and party energy.'),
  template('little-explorer', 'birthday', 'Birthday', '🧭', 'Little Explorer', 'Kids · adventure · cute', 'Join the adventure', 'art-garden', 'A sweet adventure theme for young birthdays and family parties.'),
  template('golden-milestone', 'birthday', 'Birthday', '🥂', 'Golden Milestone', 'Milestone · elegant · gold', 'Cheers to 50 years', 'art-gold', 'An elegant milestone birthday invitation for 30th, 40th, 50th and beyond.'),

  // Christmas — real templates
  template('burgundy-velvet-gold', 'christmas', 'Christmas', '🎄', 'Burgundy Velvet Gold', 'Velvet · burgundy · gold', 'A Christmas gathering', 'art-christmas', 'Burgundy velvet envelope with a gold wax seal, music, countdown and RSVP.', '/templates/christmas/01-burgundy-velvet-gold.html'),
  template('old-money-green', 'christmas', 'Christmas', '🕯️', 'Old Money Green', 'Classic · green · luxury', 'You are warmly invited', 'art-christmas', 'Forest-green envelope with ribbon, cream lace cards and a vinyl music player.', '/templates/christmas/02-old-money-green.html'),
  template('tartan-watercolor', 'christmas', 'Christmas', '🎁', 'Tartan Watercolor', 'Tartan · snowy · watercolor', 'The Christmas party', '', 'Snowy tartan styling with tilted tag cards for a cosy Christmas dinner.', '/templates/christmas/03-tartan-watercolor.html'),

  // New Year — placeholders, templates coming soon
  template('midnight-gala', 'new-year', 'New Year', '✨', 'Midnight Gala', 'Sparkling · black tie · countdown', 'Ring in the New Year', '', 'A glamorous New Year invitation with a live countdown to midnight.'),
  template('golden-countdown', 'new-year', 'New Year', '🥂', 'Golden Countdown', 'Gold · glamorous · party', 'Countdown to midnight', 'art-gold', 'Gold sparkle and party details for an unforgettable New Year night.'),
  template('fresh-start', 'new-year', 'New Year', '🎆', 'Fresh Start', 'Bright · modern · fireworks', 'Hello, New Year', 'art-cyan', 'A bright, modern design for New Year gatherings with friends and family.'),

  // Baby Shower — placeholders, templates coming soon
  template('little-cloud', 'baby-shower', 'Baby Shower', '☁️', 'Little Cloud', 'Soft · pastel · sweet', 'A little one is coming', 'art-cyan', 'A gentle pastel invitation to welcome the newest family member.'),
  template('garden-baby', 'baby-shower', 'Baby Shower', '🌸', 'Garden Baby', 'Floral · blush · gentle', 'Join us for a baby shower', 'art-garden', 'Soft florals and warm details for a relaxed baby shower celebration.'),
  template('tiny-celebration', 'baby-shower', 'Baby Shower', '🍼', 'Tiny Celebration', 'Cute · modern · minimal', 'Tiny feet, big joy', 'art-gold', 'A clean, modern baby shower design with sweet illustrated details.'),

  // Corporate — placeholders, templates coming soon
  template('executive-gala', 'corporate', 'Corporate', '🏢', 'Executive Gala', 'Premium · navy · formal', 'You are cordially invited', '', 'A formal invitation for galas, awards nights and executive events.'),
  template('product-launch', 'corporate', 'Corporate', '🚀', 'Product Launch', 'Modern · bold · tech', 'The launch event', 'art-cyan', 'A bold, modern invitation for launches, demos and brand events.'),
  template('company-celebration', 'corporate', 'Corporate', '🎉', 'Company Celebration', 'Team · bright · polished', 'Let us celebrate', 'art-garden', 'A polished team-party invitation for milestones and company celebrations.'),
];