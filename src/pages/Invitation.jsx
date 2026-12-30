import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import InvitationArtwork from '../components/InvitationArtwork.jsx';
import LogoMark from '../components/LogoMark.jsx';
import { TEMPLATES } from '../data/templates.js';
import '../invitation.css';

const DETAIL_KEYS = ['host', 'event', 'date', 'time', 'venue', 'address', 'message'];

function readInviteRequest() {
  const query = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const templateId = query.get('template') || '';
  const template = TEMPLATES.find((entry) => entry.id === templateId && entry.experience);
  const isPersonalized = DETAIL_KEYS.some((key) => query.has(key));

  if (!template) return { template: null, isSample: false, details: null };

  const fallback = template.experience.sample;
  const value = (key, sampleValue) => {
    const entered = query.get(key);
    if (entered !== null) return entered.trim().slice(0, 180);
    return isPersonalized ? '' : sampleValue;
  };

  return {
    template,
    isSample: !isPersonalized,
    details: {
      host: value('host', fallback.host),
      event: value('event', fallback.event),
      date: value('date', fallback.date),
      time: value('time', fallback.time),
      venue: value('venue', fallback.venue),
      address: value('address', fallback.address),
      message: value('message', fallback.message),
    },
  };
}

function Countdown({ year }) {
  const target = useMemo(() => new Date(`${year}-01-01T00:00:00`).getTime(), [year]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = Math.max(0, target - now);
  const units = [
    ['Days', Math.floor(remaining / 86_400_000)],
    ['Hours', Math.floor((remaining / 3_600_000) % 24)],
    ['Minutes', Math.floor((remaining / 60_000) % 60)],
    ['Seconds', Math.floor((remaining / 1_000) % 60)],
  ];

  return (
    <div className="invite-countdown" aria-label={`Countdown to ${year}`}>
      {units.map(([label, amount]) => (
        <div className="invite-countdown-unit" key={label}>
          <strong>{String(amount).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Detail({ label, value }) {
  if (!value) return null;
  return (
    <div className="invite-detail-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default function Invitation({ onNavigate }) {
  const [opened, setOpened] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());
  const request = useMemo(readInviteRequest, []);

  useEffect(() => {
    if (request.template) {
      document.title = `${request.details.event || request.template.name} | Bytellia Invitation`;
    } else {
      document.title = 'Invitation Preview | Bytellia';
    }
  }, [request]);

  if (!request.template) {
    return (
      <div className="invite-experience palette-midnight">
        <header className="invite-topline">
          <nav aria-label="Invitation navigation">
            <a className="invite-brand" href="#/templates" aria-label="Bytellia, browse invitation designs">
              <LogoMark />
              <span>bytellia</span>
            </a>
          </nav>
        </header>
        <main className="invite-error" id="invite-main">
          <p className="invite-eyebrow">Invitation preview</p>
          <h1>This invitation is not available.</h1>
          <p>Choose a design from the collection to open its preview.</p>
          <a className="invite-open-button" href="#/templates">Browse designs</a>
        </main>
        <footer className="invite-bottom-note">Bytellia Invitations</footer>
      </div>
    );
  }

  const { template, details, isSample } = request;
  const { experience } = template;
  const mapsHref = details.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${details.venue} ${details.address}`.trim())}`
    : '';
  const orderTarget = `started?template=${encodeURIComponent(template.id)}&templateName=${encodeURIComponent(template.name)}`;

  return (
    <div className={`invite-experience palette-${experience.palette}`}>
      <header className="invite-topline">
        <nav aria-label="Invitation navigation">
          <a className="invite-brand" href="#/templates" aria-label="Bytellia, browse invitation designs">
            <LogoMark />
            <span>bytellia</span>
          </a>
        </nav>
        <nav className="invite-actions" aria-label="Invitation actions">
          {!reduceMotion && (
            <button
              type="button"
              className="invite-action"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? 'Resume motion' : 'Pause motion'}
            </button>
          )}
          {isSample && <a className="invite-action" href="#/templates">Back to designs</a>}
        </nav>
      </header>

      {isSample && <p className="invite-sample-note">Sample preview. Event details can be personalized after ordering on WhatsApp.</p>}

      <main className="invite-stage" id="invite-main">
        <motion.div
          className="invite-stage-art"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
        >
          <InvitationArtwork experience={experience} opened={opened} paused={paused || reduceMotion} />
        </motion.div>

        <div className="invite-copy">
          <p className="invite-eyebrow">{template.categoryName} invitation</p>
          {!opened ? (
            <>
              <h1>{details.event || template.name}</h1>
              {details.host && <p className="invite-host">{details.host}</p>}
              {details.message && <p className="invite-message">{details.message}</p>}
              <button className="invite-open-button" type="button" onClick={() => setOpened(true)}>
                {experience.scene === 'year-transition' ? 'Reveal 2027' : 'Open invitation'}
              </button>
            </>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key="details"
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeOut' }}
              >
                <h1>{details.event || template.name}</h1>
                {details.host && <p className="invite-host">{details.host}</p>}
                {details.message && <p className="invite-message">{details.message}</p>}
                {experience.year && <Countdown year={experience.year} />}
                <dl className="invite-details">
                  <Detail label="Date" value={details.date} />
                  <Detail label="Time" value={details.time} />
                  <Detail label="Venue" value={details.venue} />
                  <Detail label="Address" value={details.address} />
                </dl>
                {mapsHref && (
                  <a className="invite-location" href={mapsHref} target="_blank" rel="noreferrer">
                    Open directions
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          )}
          {isSample && (
            <button
              type="button"
              className="invite-back-link invite-order-link"
              onClick={() => onNavigate(orderTarget)}
            >
              Choose a package for this design
            </button>
          )}
        </div>
      </main>

      <footer className="invite-bottom-note">
        {isSample
          ? 'A Bytellia design preview. Sample names and event details are editable by the Bytellia team.'
          : 'A digital invitation by Bytellia.'}
      </footer>
    </div>
  );
}
