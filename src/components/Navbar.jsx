import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/site.js';
import LogoMark from './LogoMark.jsx';

export default function Navbar({ page }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('bytellia-theme');
    return saved === 'dark' || saved === 'light'
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('bytellia-theme', theme);
  }, [theme]);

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
          aria-label="Bytellia, go to home page"
        >
          <LogoMark />
          <span className="logo-word">bytellia</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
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
          <a
            className="nav-cta"
            href="#/started"
            onClick={() => setOpen(false)}
          >
            Choose a package
          </a>
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'dark'}
            onClick={() => setTheme((value) => value === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </nav>
      </div>
    </header>
  );
}