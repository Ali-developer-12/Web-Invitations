const story = (scene, palette, host, event, date, time, venue, address, message, year = null) => ({
  scene,
  palette,
  year,
  sample: { host, event, date, time, venue, address, message },
});

const EXPERIENCES = {
  'sky-celebration': story('cake', 'sky', 'Olivia Johnson', 'A Day Made for Wishes', 'Saturday, June 12, 2027', '4:00 PM', 'The Glasshouse', 'Portland, Oregon, USA', 'Join us for cake, laughter, and a little birthday magic.'),
  'little-explorer': story('balloons', 'adventure', 'Noah Thompson', 'Noah’s Adventure Day', 'Sunday, May 16, 2027', '2:00 PM', 'Maplewood Park', 'Boulder, Colorado, USA', 'Pack your sense of adventure and celebrate with us.'),
  'golden-milestone': story('cake', 'champagne', 'James Wilson', 'James Turns 50', 'Saturday, August 21, 2027', '6:30 PM', 'The Foundry Room', 'Austin, Texas, USA', 'Fifty years, a thousand stories, and one evening to celebrate.'),
  'midnight-gold': story('year-transition', 'midnight', 'Emma Williams and James Wilson', 'New Year’s Eve Gala', 'Thursday, December 31, 2026', '9:00 PM', 'The Emery Ballroom', 'San Francisco, California, USA', 'Join us as the final moments of 2026 become the first moments of 2027.', 2027),
  'little-cloud': story('clouds', 'cloud', 'Amelia Davis', 'A Little One Is on the Way', 'Sunday, April 18, 2027', '1:00 PM', 'The Willow Room', 'Madison, Wisconsin, USA', 'Please join us for a gentle afternoon celebrating a little one on the way.'),
  'garden-baby': story('florals', 'meadow', 'Charlotte Miller and Emily Miller', 'A Garden Baby Shower', 'Saturday, June 5, 2027', '12:30 PM', 'Rosewood Conservatory', 'Richmond, Virginia, USA', 'A garden gathering for a new little life and the family who already loves them.'),
  'tiny-celebration': story('clouds', 'peach', 'Sophia Anderson', 'Tiny Feet, Big Joy', 'Sunday, July 11, 2027', '11:00 AM', 'The Sunroom at Alder House', 'Seattle, Washington, USA', 'Come share a bright morning and a little joy before the big arrival.'),
  'executive-gala': story('architecture', 'black-tie', 'The Lumen Arts Foundation', 'An Evening for the Arts', 'Friday, October 8, 2027', '7:00 PM', 'The Glass Pavilion', 'Chicago, Illinois, USA', 'An evening of conversation, live art, and a shared belief in what creativity makes possible.'),
  'product-launch': story('architecture', 'electric', 'Ethan Clark and the Northstar team', 'Northstar, Unveiled', 'Wednesday, September 15, 2027', '5:30 PM', 'Pier 27', 'San Francisco, California, USA', 'Be among the first to experience what our team has been building.'),
  'company-celebration': story('confetti', 'citrus', 'Liam Anderson and the Fieldwork team', 'A Year Worth Celebrating', 'Saturday, December 4, 2027', '6:00 PM', 'The Mill House', 'Toronto, Ontario, Canada', 'Good work deserves good company. Join us for a night together.'),
  'birthday-golden-soiree': story('cake', 'gilded', 'Isabella Brown', 'An Evening in Gold', 'Saturday, March 20, 2027', '7:00 PM', 'The Conservatory', 'Charleston, South Carolina, USA', 'Dress for a golden hour and stay for a birthday night to remember.'),
  'birthday-pastel-dream': story('balloons', 'pastel', 'Amelia Davis', 'A Garden of Birthday Wishes', 'Sunday, May 23, 2027', '3:00 PM', 'Larkspur Garden', 'Vancouver, British Columbia, Canada', 'An easy afternoon of flowers, cake, and the people we love.'),
  'new-year-fireworks-2027': story('fireworks', 'evergreen', 'Oliver Martin', 'Welcome, 2027', 'Thursday, December 31, 2026', '10:00 PM', 'The Harbor Room', 'Seattle, Washington, USA', 'Count down with us beneath a sky full of light.', 2027),
  'new-year-gala-2027': story('year-gala', 'black-gold', 'Charlotte Miller and William Taylor', 'The First Night of 2027', 'Thursday, December 31, 2026', '8:30 PM', 'The Grand Meridian', 'London, United Kingdom', 'An elegant evening to welcome a new year together.', 2027),
  'new-year-neon-2027': story('neon-year', 'neon', 'Ethan Clark', 'After Midnight: 2027', 'Thursday, December 31, 2026', '9:30 PM', 'The Switchyard', 'Brooklyn, New York, USA', 'Meet us at midnight for a bright beginning.', 2027),
  'wedding-rose-ceremony': story('envelope', 'rosewood', 'Charlotte Miller and Liam Anderson', 'A Garden Wedding', 'Saturday, September 18, 2027', '4:30 PM', 'Willow Creek Estate', 'Hudson Valley, New York, USA', 'Together with our families, we invite you to celebrate our beginning.'),
  'wedding-ivory-arches': story('rings', 'ivory', 'Isabella Brown and Oliver Martin', 'The Wedding of Isabella and Oliver', 'Saturday, June 26, 2027', '5:00 PM', 'The Glass Chapel', 'Napa Valley, California, USA', 'We would be delighted to have you with us as we say “I do.”'),
  'wedding-midnight-vows': story('envelope', 'midnight-blue', 'Sophia Anderson and Noah Thompson', 'An Evening of Vows', 'Friday, October 22, 2027', '6:00 PM', 'The Astor House', 'New York, New York, USA', 'Please join us for an intimate evening beneath the city lights.'),
  'wedding-coastal-tide': story('coast', 'coastal', 'Amelia Davis and James Wilson', 'By the Water, Together', 'Saturday, July 24, 2027', '4:00 PM', 'Driftwood Point', 'Victoria, British Columbia, Canada', 'A sea breeze, a sunset, and the people dearest to us.'),
  'wedding-copper-bloom': story('florals', 'copper', 'Emma Williams and William Taylor', 'A Day in Bloom', 'Sunday, May 30, 2027', '3:30 PM', 'The Orangerie', 'Bath, United Kingdom', 'With joy, we invite you to share our wedding day.'),
  'engagement-golden-hour': story('rings', 'honey', 'Mia Parker and Ethan Clark', 'We Said Yes', 'Saturday, April 10, 2027', '5:00 PM', 'Sunset Terrace', 'San Diego, California, USA', 'Our next chapter starts here. Celebrate our engagement with us.'),
  'engagement-garden-light': story('florals', 'sage', 'Ava Robinson and Oliver Martin', 'A Promise in the Garden', 'Sunday, June 13, 2027', '2:00 PM', 'Fernwood Gardens', 'Portland, Oregon, USA', 'A garden afternoon to celebrate a very happy yes.'),
  'engagement-modern-vow': story('rings', 'terracotta', 'Grace Miller and Liam Anderson', 'The Next Chapter', 'Friday, August 6, 2027', '6:30 PM', 'The Mercer Loft', 'Toronto, Ontario, Canada', 'Join us for drinks, dinner, and the beginning of something new.'),
  'anniversary-golden-25': story('rings', 'anniversary-gold', 'Olivia Johnson and Noah Thompson', 'Twenty-Five Years Together', 'Saturday, September 11, 2027', '6:00 PM', 'The Oak Room', 'Denver, Colorado, USA', 'Twenty-five years of stories, laughter, and the people who made them brighter.'),
  'anniversary-garden-letters': story('florals', 'rose-cream', 'Sophia Anderson and William Taylor', 'Still Choosing You', 'Sunday, July 18, 2027', '4:00 PM', 'Brookside Garden', 'Cambridge, United Kingdom', 'We would love to celebrate another chapter with our favorite people.'),
  'anniversary-starlight': story('stars', 'starlight', 'Charlotte Miller and James Wilson', 'An Anniversary Under the Stars', 'Friday, November 12, 2027', '7:00 PM', 'The Observatory Terrace', 'Edinburgh, Scotland', 'Join us for a sparkling evening and a toast to the years behind us.'),
  'graduation-capstone': story('graduation-cap', 'academic', 'Liam Anderson', 'Liam’s Graduation', 'Saturday, May 22, 2027', '2:00 PM', 'Riverside Hall', 'Ann Arbor, Michigan, USA', 'One chapter complete, another just beginning. Please celebrate with us.'),
  'graduation-golden-hour': story('diploma', 'sunrise', 'Emma Williams', 'A Day to Celebrate', 'Sunday, June 6, 2027', '1:30 PM', 'The Garden Pavilion', 'Oxford, United Kingdom', 'Your encouragement helped make this moment possible. Join us for the celebration.'),
  'graduation-next-chapter': story('graduation-cap', 'blueprint', 'Ethan Clark', 'The Next Chapter', 'Saturday, May 29, 2027', '5:00 PM', 'The Foundry', 'Boston, Massachusetts, USA', 'Come raise a glass to late nights, good friends, and what comes next.'),
  'valentines-afterglow': story('hearts', 'afterglow', 'Amelia Davis and Oliver Martin', 'An Evening for Two', 'Sunday, February 14, 2027', '6:30 PM', 'The Rose Room', 'Montreal, Quebec, Canada', 'A candlelit dinner and a little time together. We hope you can join us.'),
  'eid-lantern-evening': story('lanterns', 'eid-night', 'The Anderson Family', 'Eid Mubarak', 'Saturday, March 20, 2027', '5:00 PM', 'Anderson Family Home', 'Dearborn, Michigan, USA', 'Please join us for an evening of good food, warm company, and Eid joy.'),
  'bridal-shower-bloom': story('florals', 'bridal-bloom', 'Charlotte Miller and her family', 'A Bridal Shower for Charlotte', 'Sunday, August 1, 2027', '12:00 PM', 'The Garden Parlour', 'Savannah, Georgia, USA', 'A bright afternoon to celebrate Charlotte before her wedding day.'),
  'holiday-snowglobe': story('snowglobe', 'winter', 'The Wilson Family', 'A Winter Gathering', 'Saturday, December 18, 2027', '5:30 PM', 'The Wilson Home', 'Minneapolis, Minnesota, USA', 'Come in from the cold for a relaxed evening by the fire.'),
};

const template = (id, category, categoryName, icon, name, style, line, art, description, demo = '') => {
  const experience = EXPERIENCES[id] || null;

  return {
    id,
    category,
    categoryName,
    icon,
    name,
    style,
    line,
    art,
    description,
    demo,
    previewRoute: experience ? `#/invite?template=${encodeURIComponent(id)}` : demo,
    experience,
    previewImage: demo ? `/previews/${id}.webp` : '',
  };
};

export const TEMPLATES = [
  template('royal-burgundy', 'wedding', 'Wedding', '', 'Royal Burgundy', 'Royal · burgundy · gold', 'Ayesha & Ahmed', 'art-gold', 'A rich burgundy and gold wedding invitation with envelope opening, music and countdown.', '/templates/wedding/01-royal-burgundy.html'),
  template('emerald-nikah', 'wedding', 'Wedding', '', 'Emerald Nikah', 'Emerald · nikah · elegant', 'Together with their families', 'art-garden', 'Deep emerald styling made for Nikah and Walima celebrations.', '/templates/wedding/02-emerald-nikah.html'),
  template('midnight-navy', 'wedding', 'Wedding', '', 'Midnight Navy', 'Modern · navy · minimal', 'Save the Date', '', 'A modern navy design with clean type and a sparkling countdown.', '/templates/wedding/03-midnight-navy.html'),
  template('blush-garden', 'wedding', 'Wedding', '', 'Blush Garden', 'Floral · blush · romantic', 'Together with their families', 'art-garden', 'Soft blush florals for garden and outdoor wedding celebrations.', '/templates/wedding/04-blush-garden.html'),
  template('lake-terrace', 'wedding', 'Wedding', '', 'Lake Terrace Wedding', 'Classic · garden · formal', 'Ahmed & Fatima', '', 'An elegant lake-side wedding invitation with a formal garden presentation.', '/templates/wedding/Lake Terrace Wedding Template'),
  template('haveli-dusk', 'wedding', 'Wedding', '', 'Haveli Dusk', 'Haveli · burgundy · gold', 'Maryam & Ali', 'art-gold', 'Envelope-opening haveli wedding invitation with layered paper-theatre scenes, music and RSVP.', '#/haveli'),

  template('sky-celebration', 'birthday', 'Birthday', '', 'Sky Celebration', 'Bright · playful · confetti', 'You are invited!', 'art-cyan', 'A bright birthday scene with a candlelit cake, drifting lights, and confetti.'),
  template('little-explorer', 'birthday', 'Birthday', '', 'Little Explorer', 'Kids · adventure · cute', 'Join the adventure', 'art-garden', 'A balloon-filled birthday invitation with an illustrated trail of little discoveries.'),
  template('golden-milestone', 'birthday', 'Birthday', '', 'Golden Milestone', 'Milestone · elegant · gold', 'Cheers to 50 years', 'art-gold', 'An elegant milestone celebration framed in warm champagne light.'),
  template('birthday-golden-soiree', 'birthday', 'Birthday', '', 'An Evening in Gold', 'Gilded · black tie · birthday', 'A birthday in golden light', 'art-gold', 'A black-tie birthday scene with a sculpted cake and fine gold details.'),
  template('birthday-pastel-dream', 'birthday', 'Birthday', '', 'A Garden of Birthday Wishes', 'Pastel · garden · airy', 'A day for wishes', 'art-garden', 'Soft balloons, a garden cake, and a gentle pastel birthday palette.'),

  template('burgundy-velvet-gold', 'christmas', 'Christmas', '', 'Burgundy Velvet Gold', 'Velvet · burgundy · gold', 'A Christmas gathering', 'art-christmas', 'Burgundy velvet envelope with a gold wax seal, music and countdown.', '/templates/christmas/01-burgundy-velvet-gold.html'),
  template('old-money-green', 'christmas', 'Christmas', '', 'Old Money Green', 'Classic · green · luxury', 'You are warmly invited', 'art-christmas', 'Forest-green envelope with ribbon, cream lace cards and a vinyl music player.', '/templates/christmas/02-old-money-green.html'),
  template('tartan-watercolor', 'christmas', 'Christmas', '', 'Tartan Watercolor', 'Tartan · snowy · watercolor', 'The Christmas party', '', 'Snowy tartan styling with tilted tag cards for a cosy Christmas dinner.', '/templates/christmas/03-tartan-watercolor.html'),

  template('midnight-gold', 'new-year', 'New Year', '', 'Countdown to 2027', 'Midnight · gold · year transition', 'Ring in the New Year', 'art-gold', 'A midnight invitation where 2026 gives way to a glowing 2027.'),
  template('champagne-blush', 'new-year', 'New Year', '', 'Champagne Blush', 'Elegant · blush · rose gold', 'A sparkling celebration', 'art-garden', 'A soft, elegant New Year invitation with script headings, drifting petals, countdown and music.', '/templates/new year/champagne-blush.html'),
  template('emerald-fireworks', 'new-year', 'New Year', '', 'Emerald Fireworks', 'Art deco · emerald · gold', 'Hello, 2027', 'art-garden', 'A festive emerald New Year invitation with deco arch frames, fireworks, countdown and music.', '/templates/new year/emerald-fireworks.html'),
  template('new-year-fireworks-2027', 'new-year', 'New Year', '', 'The Night Sky', 'Evergreen · fireworks · 2027', 'Welcome, 2027', 'art-gold', 'A deep green midnight sky that opens into layered fireworks.'),
  template('new-year-gala-2027', 'new-year', 'New Year', '', 'The First Night', 'Black tie · gold · gala', 'The first night of 2027', 'art-gold', 'A formal black and gold gala invitation with a lantern-lit reveal.'),
  template('new-year-neon-2027', 'new-year', 'New Year', '', 'After Midnight', 'Neon · electric · 2027', 'Meet us in 2027', 'art-cyan', 'A bright neon New Year scene built around dimensional 2027 lettering.'),

  template('little-cloud', 'baby-shower', 'Baby Shower', '', 'Little Cloud', 'Soft · pastel · sweet', 'A little one is coming', 'art-cyan', 'Floating clouds, tiny stars, and a soft welcome for a little one on the way.'),
  template('garden-baby', 'baby-shower', 'Baby Shower', '', 'Garden Baby', 'Floral · blush · gentle', 'Join us for a baby shower', 'art-garden', 'A botanical baby shower invitation with gentle layered flowers.'),
  template('tiny-celebration', 'baby-shower', 'Baby Shower', '', 'Tiny Celebration', 'Cute · modern · minimal', 'Tiny feet, big joy', 'art-gold', 'A clean pastel invitation with cloud forms and warm welcoming light.'),

  template('executive-gala', 'corporate', 'Corporate', '', 'Executive Gala', 'Premium · navy · formal', 'You are cordially invited', '', 'A formal evening invitation with architectural frames and quiet gold accents.'),
  template('product-launch', 'corporate', 'Corporate', '', 'Product Launch', 'Modern · bold · tech', 'The launch event', 'art-cyan', 'A modern launch invitation with layered forms and an electric color accent.'),
  template('company-celebration', 'corporate', 'Corporate', '', 'Company Celebration', 'Team · bright · polished', 'Let us celebrate', 'art-garden', 'A polished team celebration framed with celebratory lights.'),

  template('wedding-rose-ceremony', 'wedding', 'Wedding', '', 'A Garden Wedding', 'Rosewood · floral · ceremony', 'Together with our families', 'art-garden', 'A romantic garden ceremony framed by sculpted roses and an opening envelope.'),
  template('wedding-ivory-arches', 'wedding', 'Wedding', '', 'Ivory Arches', 'Ivory · modern · sculptural', 'The wedding of Isabella and Oliver', 'art-gold', 'Sculptural ivory arches and softly lit wedding rings create a quiet, modern scene.'),
  template('wedding-midnight-vows', 'wedding', 'Wedding', '', 'Midnight Vows', 'Navy · candlelight · formal', 'An evening of vows', 'art-gold', 'A candlelit midnight wedding invitation with a deep blue envelope reveal.'),
  template('wedding-coastal-tide', 'wedding', 'Wedding', '', 'Coastal Tide', 'Coastal · blue · open air', 'By the water, together', 'art-cyan', 'A coastal ceremony invitation with a sculpted horizon and cool sea light.'),
  template('wedding-copper-bloom', 'wedding', 'Wedding', '', 'Copper Bloom', 'Copper · botanical · autumn', 'A day in bloom', 'art-garden', 'Autumn florals and warm copper details surround a garden wedding announcement.'),

  template('engagement-golden-hour', 'engagement', 'Engagement', '', 'Golden Hour Yes', 'Honey · rings · sunset', 'We said yes', 'art-gold', 'A pair of sculpted rings catch the last light of a warm evening.'),
  template('engagement-garden-light', 'engagement', 'Engagement', '', 'A Promise in the Garden', 'Sage · botanical · romantic', 'A very happy yes', 'art-garden', 'A garden engagement reveal with soft leaves, petals, and a ribboned invitation.'),
  template('engagement-modern-vow', 'engagement', 'Engagement', '', 'The Next Chapter', 'Terracotta · modern · editorial', 'Join us to celebrate', 'art-gold', 'A modern terracotta engagement scene with an elegant ring-box reveal.'),

  template('anniversary-golden-25', 'anniversary', 'Anniversary', '', 'Twenty-Five Years Together', 'Gold · heirloom · evening', 'A toast to the years behind us', 'art-gold', 'A pair of heirloom rings and fine gold lines mark a quarter-century together.'),
  template('anniversary-garden-letters', 'anniversary', 'Anniversary', '', 'Still Choosing You', 'Rose · garden · romantic', 'Another chapter together', 'art-garden', 'A layered garden invitation for a celebration of lasting love.'),
  template('anniversary-starlight', 'anniversary', 'Anniversary', '', 'An Anniversary Under the Stars', 'Starlight · navy · gold', 'A night to remember', 'art-gold', 'A midnight anniversary invitation with a constellation of small warm lights.'),

  template('graduation-capstone', 'graduation', 'Graduation', '', 'Liam’s Graduation', 'Academic · navy · gold', 'The next chapter begins', 'art-gold', 'A dimensional graduation cap rises above a crisp celebratory announcement.'),
  template('graduation-golden-hour', 'graduation', 'Graduation', '', 'A Day to Celebrate', 'Sunrise · ivory · gold', 'A milestone worth sharing', 'art-gold', 'A rolled diploma, golden light, and a hopeful graduation celebration.'),
  template('graduation-next-chapter', 'graduation', 'Graduation', '', 'The Next Chapter', 'Blue · editorial · confetti', 'Class of 2027', 'art-cyan', 'An editorial graduation invitation with flying confetti and a fresh blue palette.'),

  template('valentines-afterglow', 'valentines', 'Valentine’s Day', '', 'An Evening for Two', 'Afterglow · rose · candlelight', 'A little time together', 'art-garden', 'A candlelit Valentine’s invitation with floating hearts and a warm rose glow.'),
  template('eid-lantern-evening', 'eid', 'Eid', '', 'Eid Mubarak', 'Midnight · lantern · emerald', 'An evening of joy', 'art-gold', 'A crescent and illuminated lanterns welcome friends and family for Eid.'),
  template('bridal-shower-bloom', 'bridal-shower', 'Bridal Shower', '', 'A Bridal Shower for Charlotte', 'Petal · ivory · garden', 'A day for Charlotte', 'art-garden', 'An airy floral invitation for a relaxed bridal shower in the garden.'),
  template('holiday-snowglobe', 'holiday', 'Holiday Party', '', 'A Winter Gathering', 'Winter · evergreen · glass', 'Join us by the fire', 'art-christmas', 'A glassy winter scene with soft snowfall and warm festive light.'),
];
