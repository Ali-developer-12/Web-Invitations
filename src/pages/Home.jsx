import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { CATEGORIES, FAQS, PRICING_PLANS, whatsappLink } from '../data/site.js';

// TODO (team): replace placeholder template teasers with real template demos.
const TEMPLATE_TEASERS = [
  { id: 'golden-vows', name: 'Golden Vows', occasion: 'Wedding', art: 'art-gold', line: 'A & J — Save the Date' },
  { id: 'midnight-gala', name: 'Midnight Gala', occasion: 'New Year / Party', art: '', line: 'Ring in the New Year' },
  { id: 'sky-celebration', name: 'Sky Celebration', occasion: 'Birthday', art: 'art-cyan', line: 'You are invited!' },
];

const STEPS = [
  {
    title: 'Pick a design & plan',
    text: 'Choose a style you love and the plan that fits your event — Essential, Premium or Luxury.',
  },
  {
    title: 'Send your details',
    text: 'Tap Buy and you land on our WhatsApp. Share names, date, venue and photos — we do the rest.',
  },
  {
    title: 'Share one magic link',
    text: 'Within 2–3 days you receive your animated invitation link. Send it to guests and watch RSVPs arrive.',
  },
];

function HeroCard() {
  return (
    <div className="invite-stage" aria-hidden="true">
      <div className="invite-glow" />
      <span className="sparkle" style={{ top: '6%', left: '12%', fontSize: '1.4rem' }}>✦</span>
      <span className="sparkle" style={{ top: '16%', right: '8%', fontSize: '1rem', animationDelay: '0.7s' }}>✦</span>
      <span className="sparkle" style={{ bottom: '14%', left: '6%', fontSize: '0.9rem', animationDelay: '1.3s' }}>✦</span>
      <span className="sparkle" style={{ bottom: '24%', right: '14%', fontSize: '1.25rem', animationDelay: '0.4s' }}>✦</span>
      <div className="invite-card">
        <div className="monogram">✿</div>
        <p className="together">Together with their families</p>
        <p className="names">
          Amelia <span className="amp">&amp;</span> James
        </p>
        <p className="date">Saturday · 12 September 2027</p>
        <p className="venue">The Rosewood Manor, London</p>
        <div className="countdown">
          <span>128<small>Days</small></span>
          <span>07<small>Hours</small></span>
          <span>42<small>Mins</small></span>
        </div>
        <div className="envelope-flap" />
      </div>
    </div>
  );
}

export default function Home({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow" style={{ color: 'var(--cyan)' }}>
              Animated digital invitations
            </span>
            <h1>
              An invitation your guests will <span className="shine">love to open</span>
            </h1>
            <p className="hero-sub">
              Weddings, birthdays, baby showers, Christmas, New Year and corporate
              events — one beautiful animated link with RSVP, countdown, music and
              venue map. No printing, no postage, ready in days.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn btn-gold" onClick={() => onNavigate('templates')}>
                Browse templates
              </button>
              {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
              <a
                className="btn btn-ghost-light"
                href={whatsappLink('Hello Bytellia Invitations! I would like an animated invitation for my event.')}
                target="_blank"
                rel="noreferrer"
              >
                Order on WhatsApp
              </a>
            </div>
            <p className="hero-note">
              <span className="hero-stars" aria-hidden="true">★★★★★</span>{' '}
              Loved by hosts across the UK &amp; USA · Ready in 2–3 days
            </p>
          </div>
          <HeroCard />
        </div>
      </section>

      {/* Trust stats — TODO (team): replace with real numbers as orders come in. */}
      <section className="stats" aria-label="Bytellia Invitations in numbers">
        <div className="container stats-grid">
          <div><strong>2–3 days</strong><span>average delivery</span></div>
          <div><strong>1 link</strong><span>for every guest</span></div>
          <div><strong>6+</strong><span>occasion styles</span></div>
          <div><strong>24/7</strong><span>WhatsApp support</span></div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Every occasion</span>
            <h2>Invitations for life&apos;s best moments</h2>
            <p>From an elegant wedding suite to a sparkling New Year party, there is a design for your day.</p>
          </Reveal>
          <div className="cards-grid">
            {CATEGORIES.map((cat) => (
              <Reveal key={cat.id}>
                <article className={`card accent-${cat.accent}`}>
                  <span className="icon" aria-hidden="true">{cat.icon}</span>
                  <h3>{cat.name}</h3>
                  <p>{cat.blurb}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section alt-section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>From idea to inbox in three steps</h2>
            <p>No design skills needed. You share the details, we craft the magic.</p>
          </Reveal>
          <div className="steps">
            {STEPS.map((step, i) => (
              <Reveal key={step.title}>
                <article className="step">
                  <div className="step-num" aria-hidden="true">{i + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured templates teaser */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Featured designs</span>
            <h2>A first look at our styles</h2>
            <p>Real template demos are being added by our team — here is the flavour of what is coming.</p>
          </Reveal>
          <div className="cards-grid">
            {TEMPLATE_TEASERS.map((tpl) => (
              <Reveal key={tpl.id}>
                <article className="card template-card">
                  <div className={`template-art ${tpl.art}`} aria-hidden="true">{tpl.line}</div>
                  <div className="template-body">
                    <span className="tag">{tpl.occasion}</span>
                    <h3>{tpl.name}</h3>
                    <p>Template coming soon — team to add the live demo here.</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 36 }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('templates')}>
              See all templates
            </button>
          </p>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="section alt-section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Simple pricing</span>
            <h2>One payment, every guest included</h2>
            <p>No per-guest fees and no printing costs. Pay once, share with everyone.</p>
          </Reveal>
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <Reveal key={plan.id}>
                <article className={`plan${plan.featured ? ' featured' : ''}`}>
                  {plan.featured && <span className="badge">Most popular</span>}
                  <h3>{plan.name}</h3>
                  <p className="price">
                    ${plan.price} <small>/ invitation</small>
                  </p>
                  <p className="tagline">{plan.tagline}</p>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
                  <a
                    className={`btn ${plan.featured ? 'btn-gold' : 'btn-primary'}`}
                    href={whatsappLink(
                      `Hello Bytellia Invitations! I would like to buy the ${plan.name} plan ($${plan.price}). My event details are: `,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Buy the ${plan.name} plan for $${plan.price} on WhatsApp`}
                  >
                    Buy {plan.name}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials — PLACEHOLDER: do not present as real reviews. Replace with real customer words. */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Kind words</span>
            <h2>Hosts who celebrated with us</h2>
          </Reveal>
          <div className="quote-grid">
            {[1, 2, 3].map((n) => (
              <Reveal key={n}>
                <article className="quote">
                  <div className="stars" aria-hidden="true">★★★★★</div>
                  <p>Customer review coming soon — our team will add real testimonials here.</p>
                  <strong>Placeholder testimonial</strong>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="placeholder-note">Sample layout only — real reviews will replace these placeholders.</p>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="section alt-section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Frequently asked questions</h2>
          </Reveal>
          <div className="faq-list">
            {FAQS.slice(0, 3).map((faq, i) => (
              <div className="faq-item" key={faq.q}>
                <button
                  type="button"
                  id={`home-faq-button-${i}`}
                  className="faq-q"
                  aria-expanded={openFaq === i}
                  aria-controls={`home-faq-panel-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  {faq.q}
                  <span aria-hidden="true">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p className="faq-a" id={`home-faq-panel-${i}`} role="region" aria-labelledby={`home-faq-button-${i}`}>{faq.a}</p>}
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 32 }}>
            <button type="button" className="btn btn-ghost" onClick={() => onNavigate('faq')}>
              Read all FAQs
            </button>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <Reveal className="cta-band">
            <h2>Your celebration deserves a beautiful beginning</h2>
            <p>
              Tell us about your event on WhatsApp and we will craft an animated
              invitation your guests will remember — ready in 2–3 days.
            </p>
            {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
            <a
              className="btn btn-gold"
              href={whatsappLink('Hello Bytellia Invitations! I would like an animated invitation for my event.')}
              target="_blank"
              rel="noreferrer"
            >
              Start on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
