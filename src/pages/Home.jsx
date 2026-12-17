import { useRef, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import OrderModal from '../components/OrderModal.jsx';
import PlanCard from '../components/PlanCard.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { CATEGORIES, FAQS, PRICING_PLANS, whatsappLink } from '../data/site.js';

// TODO (team): replace placeholder template teasers with real template demos.
const TEMPLATE_TEASERS = [
  { id: 'golden-vows', name: 'Golden Vows', occasion: 'Wedding', art: 'art-gold', line: 'A & J — Save the Date' },
  { id: 'midnight-gala', name: 'Midnight Gala', occasion: 'New Year / Party', art: '', line: 'Ring in the New Year' },
  { id: 'sky-celebration', name: 'Sky Celebration', occasion: 'Birthday', art: 'art-cyan', line: 'You are invited!' },
];

const SCENE_LINES = {
  wedding: 'Amelia & James',
  birthday: 'You are invited!',
  christmas: 'A Christmas gathering',
  'new-year': 'Ring in the New Year',
  'baby-shower': 'A little one is coming',
  corporate: 'You are cordially invited',
};

const MARQUEE = [
  'Weddings', 'Mehndi & Nikah', 'Birthdays', 'Baby Showers', 'Christmas',
  'New Year', 'Engagements', 'Corporate Galas', 'Walima & Reception', 'Milestone Parties',
];

const PETALS = [
  { left: '6%', delay: '0s', dur: '11s', size: 13 },
  { left: '16%', delay: '3.2s', dur: '13s', size: 10 },
  { left: '38%', delay: '1.4s', dur: '12s', size: 12 },
  { left: '57%', delay: '5s', dur: '14s', size: 9 },
  { left: '72%', delay: '2.2s', dur: '11.5s', size: 13 },
  { left: '86%', delay: '4.1s', dur: '12.5s', size: 10 },
  { left: '94%', delay: '0.8s', dur: '13.5s', size: 11 },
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
    title: 'Share one beautiful link',
    text: 'Within 2–3 days you receive your animated invitation link. Send it to guests and watch RSVPs arrive.',
  },
];

function HeroCard() {
  const tiltRef = useRef(null);

  // Gentle 3D tilt following the mouse (desktop only, transform-only).
  const onMove = (event) => {
    const el = tiltRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = '';
  };

  return (
    <div className="invite-stage" aria-hidden="true" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="invite-glow" />
      <span className="sparkle" style={{ top: '5%', left: '10%', fontSize: '1.4rem' }}>✦</span>
      <span className="sparkle" style={{ top: '14%', right: '6%', fontSize: '1rem', animationDelay: '0.7s' }}>✦</span>
      <span className="sparkle" style={{ bottom: '16%', left: '4%', fontSize: '0.9rem', animationDelay: '1.3s' }}>✦</span>
      <span className="sparkle" style={{ bottom: '26%', right: '10%', fontSize: '1.25rem', animationDelay: '0.4s' }}>✦</span>
      <div className="invite-tilt" ref={tiltRef}>
        <div className="fan-card fan-left">
          <div>
            Ring in the
            <br />
            New Year
            <small>Midnight Gala</small>
          </div>
        </div>
        <div className="fan-card fan-right">
          <div>
            A little one
            <br />
            is coming
            <small>Baby Shower</small>
          </div>
        </div>
        <div className="invite-card">
          <div className="monogram">A·J</div>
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
    </div>
  );
}

export default function Home({ onNavigate }) {
  const [orderPlan, setOrderPlan] = useState(null);

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        {PETALS.map((petal, i) => (
          <span
            key={i}
            className="petal"
            aria-hidden="true"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.3,
              animationDelay: petal.delay,
              animationDuration: petal.dur,
            }}
          />
        ))}
        <div className="container hero-grid">
          <div>
            <span className="eyebrow left hero-enter">
              Animated digital invitations
            </span>
            <h1 className="hero-enter d1">
              An invitation your guests will <span className="shine">love to open</span>
            </h1>
            <p className="hero-sub hero-enter d2">
              Weddings, birthdays, baby showers, Christmas, New Year and corporate
              events — one beautiful animated link with RSVP, countdown, music and
              venue map. No printing, no postage, ready in days.
            </p>
            <div className="hero-actions hero-enter d3">
              <button type="button" className="btn btn-gold" onClick={() => onNavigate('builder')}>
                Create my free preview
              </button>
              <button type="button" className="btn btn-ghost-light" onClick={() => onNavigate('templates')}>
                Browse templates
              </button>
            </div>
            <p className="hero-note hero-enter d4">
              <span>Free preview first</span>
              <span>Ready in 2–3 days</span>
              <span>One link for every guest</span>
            </p>
          </div>
          <HeroCard />
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <span key={copy} style={{ display: 'contents' }}>
                {MARQUEE.map((item) => (
                  <span key={`${copy}-${item}`}>{item}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Trust stats — TODO (team): replace with real numbers as orders come in. */}
      <section className="stats" aria-label="Bytellia Invitations in numbers">
        <div className="container stats-grid">
          <div><strong>2–3 <em>days</em></strong><span>typical delivery</span></div>
          <div><strong>1 <em>link</em></strong><span>for every guest</span></div>
          <div><strong>6+</strong><span>occasion styles</span></div>
          <div><strong>WhatsApp</strong><span>easy ordering &amp; support</span></div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Every occasion</span>
            <h2>Invitations for life&apos;s <em>best moments</em></h2>
            <div className="ornament" aria-hidden="true">✦</div>
            <p>From an elegant wedding suite to a sparkling New Year party, there is a design for your day.</p>
          </Reveal>
          <div className="cards-grid">
            {CATEGORIES.map((cat, i) => (
              <Reveal key={cat.id} variant="scale" delay={(i % 3) * 110}>
                <article className="card category-card">
                  <div className={`category-scene scene-${cat.id}`} aria-hidden="true">
                    <div>
                      <span className="scene-icon">{cat.icon}</span>
                      <p className="scene-line">{SCENE_LINES[cat.id]}</p>
                    </div>
                  </div>
                  <div className="category-body">
                    <h3>{cat.name}</h3>
                    <p>{cat.blurb}</p>
                    <a className="category-link" href={`#/templates?category=${cat.id}`}>
                      See {cat.name.toLowerCase()} styles <span aria-hidden="true">→</span>
                    </a>
                  </div>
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
            <h2>From idea to inbox in <em>three steps</em></h2>
            <div className="ornament" aria-hidden="true">✦</div>
            <p>No design skills needed. You share the details, we design it for you.</p>
          </Reveal>
          <div className="steps">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 140}>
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
            <h2>A first look at <em>our styles</em></h2>
            <div className="ornament" aria-hidden="true">✦</div>
            <p>Real template demos are being added by our team — here is the flavour of what is coming.</p>
          </Reveal>
          <div className="cards-grid">
            {TEMPLATE_TEASERS.map((tpl, i) => (
              <Reveal key={tpl.id} variant="scale" delay={i * 120}>
                <article className="card template-card">
                  <div className={`template-art ${tpl.art}`} aria-hidden="true">
                    <div className="template-art-inner">{tpl.line}</div>
                  </div>
                  <div className="template-body">
                    <span className="tag">{tpl.occasion}</span>
                    <h3>{tpl.name}</h3>
                    <p>Live demo arriving soon — order this style and we will build it around your event.</p>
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
            <h2>One payment, <em>every guest included</em></h2>
            <div className="ornament" aria-hidden="true">✦</div>
            <p>No per-guest fees and no printing costs. Pay once, share with everyone.</p>
          </Reveal>
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 120}>
                <PlanCard plan={plan} onBuy={setOrderPlan} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Frequently asked questions</h2>
          </Reveal>
          <FaqAccordion items={FAQS.slice(0, 3)} idPrefix="home" />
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
            <h2>Your celebration deserves a <em>beautiful beginning</em></h2>
            <p>
              Tell us about your event on WhatsApp and we will craft an animated
              invitation your guests will remember — ready in 2–3 days.
            </p>
            {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
            <div className="cta-actions">
              <button type="button" className="btn btn-gold" onClick={() => onNavigate('builder')}>
                Create my free preview
              </button>
              <a
                className="btn btn-ghost-light"
                href={whatsappLink('Hello Bytellia Invitations! I would like an animated invitation for my event.')}
                target="_blank"
                rel="noreferrer"
              >
                Start on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      {orderPlan && <OrderModal plan={orderPlan} onClose={() => setOrderPlan(null)} />}
    </main>
  );
}
