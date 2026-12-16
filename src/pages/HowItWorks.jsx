import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { whatsappLink } from '../data/site.js';

const STEPS = [
  {
    icon: '🎨',
    title: 'Pick your design',
    text: 'Browse the gallery and choose a style and plan that fit your celebration.',
  },
  {
    icon: '💬',
    title: 'Share details on WhatsApp',
    text: 'Send names, date, venue, photos and any wording you love. No long forms.',
  },
  {
    icon: '👀',
    title: 'Preview & approve',
    text: 'See your invitation before you pay. Ask for tweaks until it feels right.',
  },
  {
    icon: '🔗',
    title: 'Share one link',
    text: 'Send the same link to every guest and watch RSVPs arrive in one list.',
  },
];

const FUNCTIONS = [
  { icon: '🌼', name: 'Mehndi', detail: 'Colourful opening, dress code and venue' },
  { icon: '💍', name: 'Nikah / Ceremony', detail: 'Time, location and family details' },
  { icon: '🎉', name: 'Reception / Walima', detail: 'Dinner details and guest RSVP' },
  { icon: '📍', name: 'Maps & reminders', detail: 'Directions and countdown for every event' },
];

export default function HowItWorks({ onNavigate }) {
  const [form, setForm] = useState({ name: '', guests: '2', attending: 'yes' });
  const [submitted, setSubmitted] = useState(null);
  const [error, setError] = useState('');

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setError('');
  };

  const submitDemo = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setError('Please add a name so the host knows who replied.');
      return;
    }
    setSubmitted({ ...form, name: form.name.trim() });
  };

  const resetDemo = () => {
    setSubmitted(null);
    setForm({ name: '', guests: '2', attending: 'yes' });
    setError('');
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--cyan)' }}>How it works</span>
          <h1>From “we need invitations” to replies in four easy steps</h1>
          <p>
            No design software, no printing and no chasing guests. You chat with
            us on WhatsApp; we build the animated link.
          </p>
          <div className="hero-proof" aria-label="How it works benefits">
            <span>✓ Tap-to-open envelope</span>
            <span>✓ One link for everyone</span>
            <span>✓ Live RSVP list</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="steps steps-four">
            {STEPS.map((step, index) => (
              <Reveal key={step.title}>
                <article className="step process-step">
                  <div className="step-num" aria-hidden="true">{index + 1}</div>
                  <span className="step-icon" aria-hidden="true">{step.icon}</span>
                  <h2>{step.title}</h2>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="fix-note">
            <strong>Plans changed?</strong>
            <span>
              Venue moved or timing updated? We can fix the details on the same
              link, so guests always open the latest version.
            </span>
          </Reveal>
        </div>
      </section>

      <section className="section alt-section">
        <div className="container split-grid">
          <Reveal>
            <span className="eyebrow">RSVP without the chase</span>
            <h2>Guests reply in seconds. You see one clear list.</h2>
            <p className="lead-copy">
              Instead of scattered WhatsApp messages, guests tap attending or
              not, add their guest count, and their answer lands in your RSVP
              list. You can plan seats and food with real numbers.
            </p>
            <ul className="check-list">
              <li>Name and number of guests in every reply</li>
              <li>Yes / no answers in one live list</li>
              <li>Easy for guests — no app, account or download</li>
              <li>Works from the same invitation link</li>
            </ul>
            <p className="demo-label">Try the demo form — it stays on this page and sends nothing.</p>
          </Reveal>

          <Reveal>
            <div className="rsvp-card">
              <div className="rsvp-card-head">
                <span aria-hidden="true">✉️</span>
                <div>
                  <strong>Amelia & James</strong>
                  <small>Demo RSVP · Saturday, 12 September 2027</small>
                </div>
              </div>

              {submitted ? (
                <div className="rsvp-success" role="status">
                  <span aria-hidden="true">{submitted.attending === 'yes' ? '🎉' : '💌'}</span>
                  <h3>Thank you, {submitted.name}!</h3>
                  <p>
                    {submitted.attending === 'yes'
                      ? `Your demo reply says ${submitted.guests} guest${submitted.guests === '1' ? '' : 's'} attending.`
                      : 'Your demo reply says you cannot attend. The host would see this in their list.'}
                  </p>
                  <p className="demo-label">Demo only — nothing was sent or saved.</p>
                  <button type="button" className="btn btn-ghost" onClick={resetDemo}>
                    Try the demo again
                  </button>
                </div>
              ) : (
                <form className="rsvp-form" onSubmit={submitDemo} noValidate>
                  <label>
                    Your name
                    <input
                      type="text"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="e.g. Sarah Ahmed"
                      autoComplete="name"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'rsvp-error' : undefined}
                    />
                  </label>

                  <label>
                    Number of guests
                    <select value={form.guests} onChange={update('guests')}>
                      {[1, 2, 3, 4, 5, 6].map((count) => (
                        <option key={count} value={count}>{count} guest{count > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </label>

                  <fieldset>
                    <legend>Will you attend?</legend>
                    <div className="choice-row">
                      <label className={form.attending === 'yes' ? 'selected' : ''}>
                        <input
                          type="radio"
                          name="attending"
                          value="yes"
                          checked={form.attending === 'yes'}
                          onChange={update('attending')}
                        />
                        Yes, happily
                      </label>
                      <label className={form.attending === 'no' ? 'selected' : ''}>
                        <input
                          type="radio"
                          name="attending"
                          value="no"
                          checked={form.attending === 'no'}
                          onChange={update('attending')}
                        />
                        Sorry, can’t
                      </label>
                    </div>
                  </fieldset>

                  {error && <p className="form-error" id="rsvp-error" role="alert">{error}</p>}
                  <button type="submit" className="btn btn-primary">Send demo RSVP</button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">One link, every function</span>
            <h2>Multi-day celebrations without five separate cards</h2>
            <p>
              Weddings and family celebrations often have more than one event.
              Your guests open one link and find every function, time and venue
              in order.
            </p>
          </Reveal>
          <div className="function-grid">
            {FUNCTIONS.map((item) => (
              <Reveal key={item.name}>
                <article className="function-card">
                  <span aria-hidden="true">{item.icon}</span>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="elder-note">
            <span aria-hidden="true">👵</span>
            <div>
              <h2>Made friendly for older relatives too</h2>
              <p>
                Guests simply tap the link, tap the sealed envelope to open it,
                and read large, clear details. Nothing to install, no password,
                and the RSVP buttons are big and obvious. If someone can open a
                WhatsApp photo, they can open your invitation.
              </p>
            </div>
          </Reveal>

          <p className="center-actions">
            <button type="button" className="btn btn-ghost" onClick={() => onNavigate('templates')}>
              Browse templates
            </button>
            {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
            <a
              className="btn btn-gold"
              href={whatsappLink('Hello Bytellia Invitations! I would like to start my animated invitation. My event details are: ')}
              target="_blank"
              rel="noreferrer"
            >
              Start on WhatsApp
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
