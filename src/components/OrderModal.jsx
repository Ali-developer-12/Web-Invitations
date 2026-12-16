import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, PRICING_PLANS, whatsappLink } from '../data/site.js';

// Small order form shown when a Buy button is tapped. It collects only what
// the team needs to start, then hands everything to WhatsApp in one message.
// Mobile form rules applied: few fields, choice buttons over dropdowns where
// the list is short, labels above fields, native keyboards, optional marked.
export default function OrderModal({ plan, onClose }) {
  const [name, setName] = useState('');
  const [eventType, setEventType] = useState('');
  const [date, setDate] = useState('');
  const [planId, setPlanId] = useState(plan?.id ?? 'premium');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);
  // Keep the latest onClose in a ref so the mount effect below runs once,
  // even though parents pass a fresh inline arrow on every render.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const selectedPlan = PRICING_PLANS.find((p) => p.id === planId) ?? PRICING_PLANS[1];

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstFieldRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      // Simple focus trap: keep Tab cycling inside the dialog.
      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, []);

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please tell us your name so we know who we are chatting with.';
    if (!eventType) nextErrors.eventType = 'Please choose your occasion.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstError =
        dialogRef.current?.querySelector('[aria-invalid="true"]') ??
        dialogRef.current?.querySelector('.chip-row .chip');
      firstError?.focus();
      return;
    }

    const lines = [
      'Hello Bytellia Invitations! I would like to order an invitation.',
      '',
      `Plan: ${selectedPlan.name} ($${selectedPlan.price})`,
      `My name: ${name.trim()}`,
      `Occasion: ${eventType}`,
    ];
    if (date) lines.push(`Event date: ${date}`);
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    lines.push('', 'Please send me a free preview first. Thank you!');

    // TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number.
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
        aria-describedby="order-modal-sub"
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close order form"
          onClick={onClose}
        >
          ×
        </button>

        <span className="eyebrow">Almost there</span>
        <h2 id="order-modal-title">Order the {selectedPlan.name} plan</h2>
        <p id="order-modal-sub" className="modal-sub">
          ${selectedPlan.price} per invitation · preview before you pay.
          Fill this in and we will continue on WhatsApp — no payment now.
        </p>

        <form className="order-form" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="order-name">Your name</label>
            <input
              ref={firstFieldRef}
              id="order-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Amelia Smith"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'order-name-error' : undefined}
            />
            {errors.name && <p className="form-error" id="order-name-error" role="alert">{errors.name}</p>}
          </div>

          <fieldset className="field">
            <legend>What are you celebrating?</legend>
            <div className="chip-row" role="group" aria-label="Occasion">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip${eventType === cat.name ? ' selected' : ''}`}
                  aria-pressed={eventType === cat.name}
                  onClick={() => setEventType(cat.name)}
                >
                  <span aria-hidden="true">{cat.icon}</span> {cat.name}
                </button>
              ))}
            </div>
            {errors.eventType && <p className="form-error" role="alert">{errors.eventType}</p>}
          </fieldset>

          <div className="field-grid">
            <div className="field">
              <label htmlFor="order-date">Event date <span className="optional">(optional)</span></label>
              <input
                id="order-date"
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="order-plan">Plan</label>
              <select
                id="order-plan"
                value={planId}
                onChange={(event) => setPlanId(event.target.value)}
              >
                {PRICING_PLANS.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} — ${p.price}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="order-notes">Anything we should know? <span className="optional">(optional)</span></label>
            <textarea
              id="order-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Colours, theme, venue, number of functions…"
              rows="3"
              maxLength="300"
            />
            <span className="char-count" aria-hidden="true">{notes.length}/300</span>
          </div>

          <button type="submit" className="btn btn-primary modal-submit">
            Send on WhatsApp
          </button>
          <p className="modal-note">
            This opens WhatsApp with your details ready to send. You review the
            message before it goes — nothing is charged now.
          </p>
        </form>
      </div>
    </div>
  );
}
