import { useEffect, useState } from 'react';
import { NAV_LINKS, whatsappLink } from '../data/site.js';

export default function Navbar({ page, onNavigate }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="logo"
          onClick={() => go('home')}
          aria-label="Bytellia Invitations — go to home page"
          style={{ background: 'none', border: 'none', color: 'inherit', textAlign: 'left' }}
        >
          <span className="logo-mark" aria-hidden="true">✉️</span>
          <span>
            bytellia
            <small>Invitations</small>
          </span>
        </button>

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
            <button
              key={link.id}
              type="button"
              className={page === link.id ? 'active' : ''}
              aria-current={page === link.id ? 'page' : undefined}
              onClick={() => go(link.id)}
            >
              {link.label}
            </button>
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
