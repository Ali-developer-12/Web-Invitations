import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Reveal from '../components/Reveal.jsx';
import { TEMPLATES } from '../data/templates.js';
import { PRICING_PLANS } from '../data/site.js';

const EVENT_TYPES = [
  'Weddings',
  'Birthdays',
  'Engagements',
  'Anniversaries',
  'Baby Showers',
  'Graduation Parties',
  'Corporate Events',
  'Other Celebrations',
];

const BENEFITS = [
  ['01', 'A considered first impression', 'An invitation designed to set the tone before the celebration begins.'],
  ['02', 'Details that feel like yours', 'Names, dates, places and the personal touches that make the occasion specific.'],
  ['03', 'One link to share', 'Send the finished invitation from a browser, wherever your guests are.'],
  ['04', 'Made for the screen in your hand', 'A portrait-first experience designed to feel at home on a phone.'],
];

const INCLUDED = [
  ['Personalized design', 'Your event details are worked into the selected invitation style.'],
  ['Animated presentation', 'The invitation opens with the movement made for its design.'],
  ['Event information', 'Share the names, date, time and venue your guests need.'],
  ['Shareable link', 'Send the finished invitation through one convenient link.'],
];

const FAQS = [
  ['What is a digital invitation?', 'It is a personalized invitation page designed for phones and other screens, created around your event and shared through one link.'],
  ['How do I order?', 'Browse a template, choose a package, and use the WhatsApp button to send Bytellia your event details.'],
  ['Can I choose a design?', 'Yes. The Templates page shows the available styles, and you can carry your selection into the ordering page.'],
  ['Can I customize my invitation?', 'Yes. You can share names, dates, venues, event details and available photos with the Bytellia team.'],
  ['How will I receive it?', 'Bytellia creates the invitation and provides the finished shareable link.'],
  ['How do I share the invitation?', 'Send the finished link through WhatsApp, email or any platform you normally use.'],
  ['Does it work on mobile?', 'Yes. The invitation and the product website are designed for mobile, tablet and desktop screens.'],
];

const HERO_PHONES = [
  { id: 'emerald-nikah', className: 'phone-left', angle: -12, delay: 0.12 },
  { id: 'royal-burgundy', className: 'phone-main', angle: -2, delay: 0 },
  { id: 'lake-terrace', className: 'phone-right', angle: 11, delay: 0.22 },
];

function InvitationPhone({ template, className, angle, delay, paused, reduceMotion }) {
  const isPrimary = className === 'phone-main';
  const settle = {
    opacity: 1,
    y: 0,
    rotateX: 0,
    rotateY: angle,
    rotateZ: angle,
    scale: 1,
  };
  const float = {
    opacity: 1,
    y: [0, -9, 0],
    rotateX: [0, 1.4, 0],
    rotateY: angle,
    rotateZ: [angle, angle + 1, angle],
    scale: 1,
  };

  return (
    <motion.div
      className={`phone ${className}`}
      initial={reduceMotion ? false : { opacity: 0, y: 48, rotateZ: angle + 5, scale: 0.94 }}
      animate={reduceMotion || paused ? settle : float}
      transition={{
        opacity: { duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : delay },
        scale: { duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : delay },
        y: reduceMotion || paused
          ? { duration: 0.2 }
          : { duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay },
        rotateX: reduceMotion || paused
          ? { duration: 0.2 }
          : { duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay },
        rotateZ: reduceMotion || paused
          ? { duration: 0.2 }
          : { duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay },
      }}
      whileHover={reduceMotion ? undefined : { y: -12, rotateY: angle + 3 }}
      aria-hidden={!isPrimary}
    >
      <img
        src={template.previewImage}
        alt={isPrimary ? `${template.name} invitation preview` : ''}
        width="390"
        height="844"
        loading="eager"
        fetchpriority={isPrimary ? 'high' : 'auto'}
        decoding="async"
      />
      <span className="phone-camera" aria-hidden="true" />
      <span className="phone-reflection" aria-hidden="true" />
    </motion.div>
  );
}

export default function Home({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroDrift = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const featured = ['royal-burgundy', 'emerald-nikah', 'lake-terrace']
    .map((id) => TEMPLATES.find((template) => template.id === id))
    .filter(Boolean);
  const heroPhones = HERO_PHONES
    .map((phone) => ({ ...phone, template: TEMPLATES.find((item) => item.id === phone.id) }))
    .filter((phone) => phone.template);

  const chooseTemplate = (template) => {
    onNavigate(`started?template=${encodeURIComponent(template.id)}&templateName=${encodeURIComponent(template.name)}`);
  };

  return (
    <main>
      <section className="home-hero" ref={heroRef}>
        <div className="container home-hero-grid">
          <Reveal className="hero-copy">
            <p className="eyebrow">Digital invitations by Bytellia</p>
            <h1>
              Every celebration
              <span className="hero-type">begins with a feeling.</span>
            </h1>
            <p className="hero-lede">
              A digital invitation shaped around your celebration, animated to open with care and ready to share through one link.
            </p>
            <div className="hero-actions">
              <motion.button
                type="button"
                className="btn btn-primary"
                whileHover={reduceMotion ? undefined : { y: -3 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                onClick={() => onNavigate('templates')}
              >
                Browse invitation designs
              </motion.button>
              <motion.button
                type="button"
                className="btn btn-secondary"
                whileHover={reduceMotion ? undefined : { y: -3 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                onClick={() => onNavigate('started')}
              >
                See package options
              </motion.button>
            </div>
          </Reveal>

          <motion.div className="hero-visual" style={{ y: reduceMotion ? 0 : heroDrift }}>
            <div className="hero-stage" role="group" aria-label="Bytellia invitation previews">
              <span className="hero-arch" aria-hidden="true" />
              {heroPhones.map((phone) => (
                <InvitationPhone
                  key={phone.id}
                  {...phone}
                  paused={motionPaused}
                  reduceMotion={reduceMotion}
                />
              ))}
              <span className="hero-seal" aria-hidden="true" />
              <p className="hero-caption">Made for the moment you are gathering for.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="event-marquee" role="region" aria-label="Occasions for a Bytellia invitation">
        <div className="marquee-window">
          <motion.div
            className="marquee-track"
            animate={reduceMotion || motionPaused ? { x: '0%' } : { x: ['0%', '-50%'] }}
            transition={reduceMotion || motionPaused
              ? { duration: 0 }
              : { duration: 28, ease: 'linear', repeat: Infinity }}
          >
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
                {EVENT_TYPES.map((event) => (
                  <span key={`${copy}-${event}`}>{event}<i aria-hidden="true" /></span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
        {!reduceMotion && (
          <button
            type="button"
            className="motion-toggle"
            aria-pressed={motionPaused}
            onClick={() => setMotionPaused((paused) => !paused)}
          >
            {motionPaused ? 'Resume motion' : 'Pause motion'}
          </button>
        )}
      </div>

      <section className="difference-section">
        <div className="container difference-grid">
          <div className="difference-visual-wrap">
            <Reveal className="difference-visual">
              <div className="difference-frame">
                <img
                  src="/previews/blush-garden.webp"
                  alt="Blush Garden digital wedding invitation"
                  width="390"
                  height="844"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Reveal>
          </div>
          <div className="difference-copy">
            <Reveal>
              <p className="eyebrow">The Bytellia difference</p>
              <h2>More than the details. A feeling before the day.</h2>
            </Reveal>
            <div className="benefit-list">
              {BENEFITS.map(([number, title, text], index) => (
                <Reveal className="benefit-item" delay={index * 80} key={number}>
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <Reveal className="section-heading-row">
            <div>
              <p className="eyebrow">A few from the collection</p>
              <h2>Start with a design you can make yours.</h2>
            </div>
            <button type="button" className="text-link" onClick={() => onNavigate('templates')}>
              See all invitation designs
            </button>
          </Reveal>
          <div className="featured-grid">
            {featured.map((template, index) => (
              <Reveal className="featured-card" delay={index * 100} key={template.id}>
                <motion.article
                  className="template-card"
                  whileHover={reduceMotion ? undefined : { y: -8, rotateX: 1.5, rotateY: index === 1 ? 1 : -1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                >
                  <div className="template-card-preview">
                    <img
                      src={template.previewImage}
                      alt={`${template.name} invitation preview`}
                      width="390"
                      height="844"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="template-card-body">
                    <p className="template-category">{template.categoryName}</p>
                    <h3>{template.name}</h3>
                    <p>{template.description}</p>
                    <div className="card-actions">
                      <a className="btn btn-secondary" href={template.demo} target="_blank" rel="noreferrer">
                        Open preview
                      </a>
                      <button type="button" className="btn btn-primary" onClick={() => chooseTemplate(template)}>
                        Choose design
                      </button>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section included-section">
        <div className="container included-layout">
          <Reveal className="included-heading">
            <p className="eyebrow">The finished invitation</p>
            <h2>Every detail has a purpose.</h2>
            <p>Designed to carry the practical information and the atmosphere of your event.</p>
          </Reveal>
          <div className="included-grid">
            {INCLUDED.map(([title, text], index) => (
              <Reveal className="included-item" delay={index * 70} key={title}>
                <span className="included-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container process-layout">
          <Reveal className="process-heading">
            <p className="eyebrow">From idea to invitation</p>
            <h2>A personal process, from first choice to final link.</h2>
          </Reveal>
          <div className="process-list">
            {[
              ['Choose your design', 'Browse the collection and select a style that fits your celebration.'],
              ['Share event details', 'Send names, dates, venue information and other details on WhatsApp.'],
              ['Receive the invitation', 'Bytellia creates the invitation and provides the completed shareable link.'],
            ].map(([title, text], index) => (
              <Reveal className="process-step" delay={index * 100} key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section pricing-preview-section">
        <div className="container">
          <Reveal className="section-heading-row">
            <div>
              <p className="eyebrow">Invitation packages</p>
              <h2>Choose the level of detail you need.</h2>
            </div>
            <button type="button" className="text-link" onClick={() => onNavigate('started')}>
              Compare all packages
            </button>
          </Reveal>
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan, index) => (
              <Reveal className="pricing-wrap" delay={index * 90} key={plan.id}>
                <motion.article
                  className={`pricing-card${plan.id === 'standard' ? ' featured-plan' : ''}`}
                  whileHover={reduceMotion ? undefined : { y: -8, rotateX: 1, rotateY: index === 1 ? 0 : index === 0 ? 1.5 : -1.5 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                >
                  <p className="plan-name">{plan.name}</p>
                  <p className="plan-price">${plan.price}</p>
                  <p>{plan.tagline}</p>
                  <ul>
                    {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <button type="button" className="btn btn-primary" onClick={() => onNavigate(`started?package=${plan.id}`)}>
                    Choose {plan.name}
                  </button>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-layout">
          <Reveal>
            <p className="eyebrow">Good to know</p>
            <h2>Questions before you begin?</h2>
          </Reveal>
          <div className="faq-list">
            {FAQS.map(([question, answer], index) => (
              <div className={`faq-item${openFaq === index ? ' open' : ''}`} key={question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-answer"><p>{answer}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-inner">
          <Reveal>
            <p className="eyebrow">A good place to begin</p>
            <h2>Give your celebration a beautiful first impression.</h2>
            <p>Choose a design or tell Bytellia what you have in mind.</p>
            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('templates')}>
                Browse invitation designs
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => onNavigate('started')}>
                See package options
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
