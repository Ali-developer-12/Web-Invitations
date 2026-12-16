import { useEffect, useState } from 'react';
import { NAV_LINKS, whatsappLink } from '../data/site.js';

export default function Navbar({ page }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          className="logo"
          href="#/"
          onClick={() => setOpen(false)}
          aria-label="Bytellia Invitations — go to home page"
        >
          <span className="logo-mark" aria-hidden="true">✉️</span>
          <span>
            bytellia
            <small>Invitations</small>
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>

        <nav id="primary-navigation" className={`nav-links${open ? ' open' : ''}`} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.id === 'home' ? '#/' : `#/${link.id}`}
              className={page === link.id ? 'active' : ''}
              aria-current={page === link.id ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
          <a
            className="btn btn-gold nav-cta"
            href={whatsappLink('Hello Bytellia Invitations! I would like an animated invitation for my event.')}
            target="_blank"
            rel="noreferrer"
          >
            Order on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
