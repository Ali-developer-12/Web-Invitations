import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, whatsappLink } from '../data/site.js';

// "Create your preview" — a fully client-side invitation builder.
// Guests/hosts type their details and watch an animated envelope invitation
// update instantly. The preview carries a tiled diagonal SAMPLE watermark
// (removed after ordering). No data leaves the browser until the visitor
// taps the WhatsApp order button.

const THEMES = [
  {
    id: 'navy-gold',
    name: 'Navy & Gold',
    swatch: 'linear-gradient(135deg, #0b1226 55%, #c9a227)',
    vars: {
      '--card-bg': 'linear-gradient(170deg, #fffdf5, #ffffff 58%)',
      '--card-ink': '#0b1226',
      '--card-muted': '#5b6a8c',
      '--card-accent': '#c9a227',
      '--card-accent-2': '#4f46e5',
      '--env-bg': 'linear-gradient(160deg, #111a38, #0b1226)',
      '--env-flap': 'linear-gradient(180deg, #1b2750, #111a38)',
      '--seal-bg': 'radial-gradient(circle at 35% 30%, #e9cf7a, #c9a227 70%)',
      '--seal-ink': '#0b1226',
    },
  },
  {
    id: 'indigo-cyan',
    name: 'Indigo & Cyan',
    swatch: 'linear-gradient(135deg, #4f46e5 55%, #06b6d4)',
    vars: {
      '--card-bg': 'linear-gradient(170deg, #f4f7ff, #ffffff 58%)',
      '--card-ink': '#141b3d',
      '--card-muted': '#55648c',
      '--card-accent': '#4f46e5',
      '--card-accent-2': '#06b6d4',
      '--env-bg': 'linear-gradient(160deg, #4f46e5, #23206b)',
      '--env-flap': 'linear-gradient(180deg, #6258f0, #3d35c4)',
      '--seal-bg': 'radial-gradient(circle at 35% 30%, #7dd8ec, #06b6d4 72%)',
      '--seal-ink': '#062a36',
    },
  },
  {
    id: 'rose',
    name: 'Rose Blush',
    swatch: 'linear-gradient(135deg, #7c2d4e 55%, #e8a2b8)',
    vars: {
      '--card-bg': 'linear-gradient(170deg, #fff7f9, #ffffff 58%)',
      '--card-ink': '#4a1f33',
      '--card-muted': '#8a5a6d',
      '--card-accent': '#b64a72',
      '--card-accent-2': '#e8a2b8',
      '--env-bg': 'linear-gradient(160deg, #7c2d4e, #4a1f33)',
      '--env-flap': 'linear-gradient(180deg, #93395f, #662544)',
      '--seal-bg': 'radial-gradient(circle at 35% 30%, #f3c3d3, #d97b9c 72%)',
      '--seal-ink': '#4a1f33',
    },
  },
  {
    id: 'emerald',
    name: 'Emerald',
    swatch: 'linear-gradient(135deg, #0c3b2e 55%, #c9a227)',
    vars: {
      '--card-bg': 'linear-gradient(170deg, #f4fbf7, #ffffff 58%)',
      '--card-ink': '#0c3b2e',
      '--card-muted': '#4f7264',
      '--card-accent': '#14795c',
      '--card-accent-2': '#c9a227',
      '--env-bg': 'linear-gradient(160deg, #0f4a39, #082a20)',
      '--env-flap': 'linear-gradient(180deg, #16604a, #0c3b2e)',
      '--seal-bg': 'radial-gradient(circle at 35% 30%, #e9cf7a, #c9a227 70%)',
      '--seal-ink': '#0c3b2e',
    },
  },
];

const FONT_STYLES = [
  { id: 'elegant', name: 'Elegant Serif', stack: 'Georgia, "Times New Roman", serif' },
  { id: 'modern', name: 'Modern Sans', stack: '"Segoe UI", system-ui, -apple-system, sans-serif' },
  { id: 'classic', name: 'Classic', stack: '"Palatino Linotype", "Book Antiqua", Palatino, serif' },
  { id: 'playful', name: 'Playful', stack: '"Trebuchet MS", "Segoe UI", system-ui, sans-serif' },
];

const EVENT_LINES = {
  Wedding: 'Together with their families',
  Birthday: 'Join us to celebrate',
  Christmas: 'You are warmly invited',
  'New Year': 'Ring in the New Year with us',
  'Baby Shower': 'A little one is on the way',
  Corporate: 'You are cordially invited',
};

function defaultDate() {
  const d = new Date();
  d.setDate(d.getDate() + 90);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const STORAGE_KEY = 'web-invitations-builder-v1';

function loadSavedForm() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === 'object') return { ...INITIAL, ...saved };
  } catch {
    // Private mode / blocked storage: fall back to defaults.
  }
  return INITIAL;
}

const INITIAL = {
  eventType: 'Wedding',
  names: 'Amelia & James',
  date: defaultDate(),
  time: '16:00',
  venue: 'The Rosewood Manor',
  city: 'London',
  message: 'Dinner, dancing and celebration to follow. We cannot wait to share our day with you.',
  themeId: 'navy-gold',
  fontId: 'elegant',
};

function formatDate(value) {
  if (!value) return 'Date to be announced';
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return 'Date to be announced';
  return parsed.toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

function formatTime(value) {
  if (!value) return '';
  const [h, m] = value.split(':').map(Number);
  if (Number.isNaN(h)) return '';
  const parsed = new Date();
  parsed.setHours(h, m || 0, 0, 0);
  return parsed.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' });
}

function useCountdown(date, time) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  return useMemo(() => {
    if (!date) return null;
    const target = new Date(`${date}T${time || '12:00'}:00`).getTime();
    if (Number.isNaN(target)) return null;
    const diff = target - now;
    if (diff <= 0) return { past: true, days: 0, hours: 0, mins: 0 };
    return {
      past: false,
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      mins: Math.floor((diff % 3600000) / 60000),
    };
  }, [date, time, now]);
}

function Watermark() {
  // Tiled diagonal watermark: repeated across the whole card so it cannot be
  // cropped out, at an opacity that protects without hiding the design.
  return (
    <div className="watermark" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <span key={i}>SAMPLE • WEB INVITATIONS</span>
      ))}
    </div>
  );
}

export default function Builder({ onNavigate }) {
  const [form, setForm] = useState(loadSavedForm);
  const [opened, setOpened] = useState(false);
  const [mobileView, setMobileView] = useState('edit');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Remember the visitor's details on this device so a reload or an
  // accidental back-tap never loses their work. Nothing leaves the browser.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {
      // Storage unavailable: the builder still works without persistence.
    }
  }, [form]);

  const theme = THEMES.find((t) => t.id === form.themeId) ?? THEMES[0];
  const font = FONT_STYLES.find((f) => f.id === form.fontId) ?? FONT_STYLES[0];
  const countdown = useCountdown(form.date, form.time);

  const set = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };
  const blur = (key) => () => setTouched((prev) => ({ ...prev, [key]: true }));

  const validate = (values) => {
    const next = {};
    if (!values.names.trim()) next.names = 'Add the name(s) for the front of the card.';
    if (!values.date) next.date = 'Pick your event date so the countdown works.';
    if (!values.venue.trim()) next.venue = 'Add the venue name guests will look for.';
    return next;
  };

  const liveErrors = validate(form);
  const showError = (key) => (touched[key] || errors[key]) && liveErrors[key];

  const order = () => {
    const next = validate(form);
    setErrors(next);
    setTouched({ names: true, date: true, venue: true });
    if (Object.keys(next).length > 0) {
      setMobileView('edit');
      // Wait for the edit form to become visible before focusing.
      requestAnimationFrame(() => {
        document.getElementById(`builder-${Object.keys(next)[0]}`)?.focus();
      });
      return;
    }
    const lines = [
      'Hello Web Invitations! I built a sample preview and would like to order this invitation.',
      '',
      `Occasion: ${form.eventType}`,
      `Names / host: ${form.names.trim()}`,
      `Date: ${formatDate(form.date)}${form.time ? ` at ${formatTime(form.time)}` : ''}`,
      `Venue: ${form.venue.trim()}${form.city.trim() ? `, ${form.city.trim()}` : ''}`,
      `Theme: ${theme.name}`,
      `Font style: ${font.name}`,
    ];
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);
    lines.push('', 'Please remove the watermark and send my final link. Thank you!');
    // TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number.
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const reset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore: reset below still restores defaults.
    }
    setForm({ ...INITIAL, date: defaultDate() });
    setOpened(false);
    setErrors({});
    setTouched({});
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Free sample preview</span>
          <h1>Create your invitation <em>preview</em></h1>
          <p>
            Type your details and watch your animated invitation come to life.
            Tap the envelope to open it, just like your guests will. Order on
            WhatsApp when you love it — the watermark comes off.
          </p>
          <div className="hero-proof" aria-label="Builder benefits">
            <span>Instant live preview</span>
            <span>No sign-up</span>
            <span>Pay only when happy</span>
          </div>
        </div>
      </section>

      <section className="section builder-section">
        <div className="container">
          <div className="builder-mobile-toggle" role="group" aria-label="Builder view">
            <button
              type="button"
              className={mobileView === 'edit' ? 'active' : ''}
              aria-pressed={mobileView === 'edit'}
              onClick={() => setMobileView('edit')}
            >
              ✏️ Edit details
            </button>
            <button
              type="button"
              className={mobileView === 'preview' ? 'active' : ''}
              aria-pressed={mobileView === 'preview'}
              onClick={() => setMobileView('preview')}
            >
              👀 See preview
            </button>
          </div>

          <div className="builder-grid">
            <form
              className={`builder-form${mobileView === 'preview' ? ' mobile-hidden' : ''}`}
              onSubmit={(event) => event.preventDefault()}
              aria-label="Invitation details"
            >
              <fieldset className="field">
                <legend>1 · What are you celebrating?</legend>
                <div className="chip-row">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`chip${form.eventType === cat.name ? ' selected' : ''}`}
                      aria-pressed={form.eventType === cat.name}
                      onClick={() => setForm((prev) => ({ ...prev, eventType: cat.name }))}
                    >
                      <span aria-hidden="true">{cat.icon}</span> {cat.name}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="field">
                <label htmlFor="builder-names">2 · Names / host on the card</label>
                <input
                  id="builder-names"
                  type="text"
                  value={form.names}
                  onChange={set('names')}
                  onBlur={blur('names')}
                  maxLength="60"
                  placeholder="e.g. Amelia & James"
                  autoComplete="off"
                  aria-invalid={Boolean(showError('names'))}
                  aria-describedby={showError('names') ? 'builder-names-error' : undefined}
                />
                <span className="char-count" aria-hidden="true">{form.names.length}/60</span>
                {showError('names') && (
                  <p className="form-error" id="builder-names-error" role="alert">{liveErrors.names}</p>
                )}
              </div>

              <div className="field-grid">
                <div className="field">
                  <label htmlFor="builder-date">3 · Event date</label>
                  <input
                    id="builder-date"
                    type="date"
                    min={new Date().toISOString().slice(0, 10)}
                    value={form.date}
                    onChange={set('date')}
                    onBlur={blur('date')}
                    aria-invalid={Boolean(showError('date'))}
                    aria-describedby={showError('date') ? 'builder-date-error' : undefined}
                  />
                  {showError('date') && (
                    <p className="form-error" id="builder-date-error" role="alert">{liveErrors.date}</p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="builder-time">Start time</label>
                  <input id="builder-time" type="time" value={form.time} onChange={set('time')} />
                </div>
              </div>

              <div className="field-grid">
                <div className="field">
                  <label htmlFor="builder-venue">4 · Venue</label>
                  <input
                    id="builder-venue"
                    type="text"
                    value={form.venue}
                    onChange={set('venue')}
                    onBlur={blur('venue')}
                    maxLength="70"
                    placeholder="e.g. The Rosewood Manor"
                    autoComplete="off"
                    aria-invalid={Boolean(showError('venue'))}
                    aria-describedby={showError('venue') ? 'builder-venue-error' : undefined}
                  />
                  {showError('venue') && (
                    <p className="form-error" id="builder-venue-error" role="alert">{liveErrors.venue}</p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="builder-city">City <span className="optional">(optional)</span></label>
                  <input
                    id="builder-city"
                    type="text"
                    value={form.city}
                    onChange={set('city')}
                    maxLength="40"
                    placeholder="e.g. London"
                    autoComplete="address-level2"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="builder-message">5 · Message for guests <span className="optional">(optional)</span></label>
                <textarea
                  id="builder-message"
                  value={form.message}
                  onChange={set('message')}
                  rows="3"
                  maxLength="180"
                  placeholder="Dinner, dancing and celebration to follow…"
                />
                <span className="char-count" aria-hidden="true">{form.message.length}/180</span>
              </div>

              <fieldset className="field">
                <legend>6 · Colour theme</legend>
                <div className="theme-row">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`theme-swatch${form.themeId === t.id ? ' selected' : ''}`}
                      aria-pressed={form.themeId === t.id}
                      onClick={() => setForm((prev) => ({ ...prev, themeId: t.id }))}
                    >
                      <span className="swatch-dot" style={{ background: t.swatch }} aria-hidden="true" />
                      {t.name}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="field">
                <legend>7 · Font style</legend>
                <div className="chip-row">
                  {FONT_STYLES.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`chip${form.fontId === f.id ? ' selected' : ''}`}
                      aria-pressed={form.fontId === f.id}
                      style={{ fontFamily: f.stack }}
                      onClick={() => setForm((prev) => ({ ...prev, fontId: f.id }))}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="builder-actions">
                <button type="button" className="btn btn-gold builder-order" onClick={order}>
                  Order this invitation on WhatsApp
                </button>
                <button type="button" className="btn btn-ghost" onClick={reset}>
                  Reset
                </button>
              </div>
              <p className="builder-note">
                Your details stay in your browser until you tap order. Nothing is
                charged now — we confirm everything with you on WhatsApp first.
              </p>
            </form>

            <div className={`builder-preview${mobileView === 'edit' ? ' mobile-hidden' : ''}`}>
              <div className="preview-sticky">
                <div
                  className={`preview-stage${opened ? ' is-open' : ''}`}
                  style={theme.vars}
                >
                  <span className="sparkle" style={{ top: '5%', left: '8%', fontSize: '1.2rem' }} aria-hidden="true">✦</span>
                  <span className="sparkle" style={{ top: '12%', right: '7%', fontSize: '0.95rem', animationDelay: '0.8s' }} aria-hidden="true">✦</span>
                  <span className="sparkle" style={{ bottom: '9%', left: '10%', fontSize: '0.85rem', animationDelay: '1.4s' }} aria-hidden="true">✦</span>

                  <article
                    className="preview-card"
                    aria-label={`Sample ${form.eventType} invitation preview for ${form.names || 'your event'}`}
                  >
                    <div className="preview-card-inner" style={{ fontFamily: font.stack }}>
                      <p className="preview-eyebrow">{EVENT_LINES[form.eventType] ?? 'You are invited'}</p>
                      <p className="preview-names">{form.names.trim() || 'Your Names'}</p>
                      <div className="preview-divider" aria-hidden="true"><span>✦</span></div>
                      <p className="preview-date">
                        {formatDate(form.date)}
                        {form.time ? ` · ${formatTime(form.time)}` : ''}
                      </p>
                      <p className="preview-venue">
                        {form.venue.trim() || 'Your venue'}
                        {form.city.trim() ? `, ${form.city.trim()}` : ''}
                      </p>
                      {form.message.trim() && <p className="preview-message">{form.message.trim()}</p>}
                      {countdown && !countdown.past && (
                        <div className="preview-countdown" aria-label="Countdown to the event">
                          <span>{countdown.days}<small>Days</small></span>
                          <span>{countdown.hours}<small>Hours</small></span>
                          <span>{countdown.mins}<small>Mins</small></span>
                        </div>
                      )}
                      {countdown?.past && (
                        <p className="preview-past">This date has passed — pick a future date for the countdown.</p>
                      )}
                      <p className="preview-rsvp">Kindly respond · RSVP inside</p>
                    </div>
                    <Watermark />
                  </article>

                  <button
                    type="button"
                    className="envelope"
                    aria-expanded={opened}
                    aria-label={opened ? 'Close the envelope' : 'Tap to open the invitation'}
                    onClick={() => setOpened((v) => !v)}
                  >
                    <span className="envelope-body" aria-hidden="true" />
                    <span className="envelope-flap-top" aria-hidden="true" />
                    <span className="envelope-seal" aria-hidden="true">B</span>
                    <span className="envelope-label">
                      {opened ? 'Tap to close' : 'Tap to open'}
                      <small>{form.eventType} invitation</small>
                    </span>
                  </button>
                </div>

                <p className="watermark-note">
                  This is a sample preview. The <strong>SAMPLE</strong> watermark is
                  removed after ordering — your guests see a clean, finished card.
                </p>
                <div className="builder-actions preview-actions">
                  <button type="button" className="btn btn-gold builder-order" onClick={order}>
                    Order this invitation on WhatsApp
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setOpened((v) => !v)}
                    aria-expanded={opened}
                  >
                    {opened ? 'Close envelope' : 'Open envelope'}
                  </button>
                </div>
                <p className="builder-note">
                  Prefer a finished design?{' '}
                  <button type="button" className="text-link" onClick={() => onNavigate('templates')}>
                    Browse templates
                  </button>{' '}
                  or{' '}
                  <button type="button" className="text-link" onClick={() => onNavigate('pricing')}>
                    compare plans
                  </button>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
