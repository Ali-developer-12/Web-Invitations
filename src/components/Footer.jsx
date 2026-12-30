import LogoMark from './LogoMark.jsx';
import { CONTACT_EMAIL } from '../data/site.js';

const SOCIAL_LINKS = [
  ['Instagram', 'https://www.instagram.com/bytelliahq'],
  ['Threads', 'https://www.threads.net/@bytelliahq'],
  ['X', 'https://x.com/bytelliahq'],
  ['GitHub', 'https://github.com/bytelliahq'],
  ['YouTube', 'https://www.youtube.com/@bytelliahq'],
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="logo" href="#/" aria-label="Bytellia, go to home page">
            <LogoMark />
            <span className="logo-word">bytellia</span>
          </a>
          <p>Byte by byte, building big.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          <a href="#/">Home</a>
          <a href="#/templates">Templates</a>
          <a href="#/started">Let's Get Started</a>
        </nav>
        <nav aria-label="Social media">
          <h2>Follow</h2>
          {SOCIAL_LINKS.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noreferrer">{name}</a>
          ))}
        </nav>
        <div>
          <h2>Contact</h2>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Bytellia</span>
        <span>Built in Pakistan</span>
      </div>
    </footer>
  );
}
