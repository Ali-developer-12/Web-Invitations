import { CATEGORIES, NAV_LINKS, whatsappLink } from '../data/site.js';
import LogoMark from './LogoMark.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <h2>Preview first. <em>Pay when you love it.</em></h2>
            <p>Tell us about your celebration and see your animated invitation before you decide.</p>
          </div>
          <a
            className="btn btn-gold"
            href={whatsappLink('Hello Bytellia Invitations! I would like a free invitation preview. My event details are: ')}
            target="_blank"
            rel="noreferrer"
          >
            Start on WhatsApp
          </a>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="logo" href="#/" aria-label="Bytellia Invitations — go to home page">
              <LogoMark />
              <span className="logo-word">
                bytellia<span className="dot">.</span>
                <small>Invitations</small>
              </span>
            </a>
            <p>
              Beautiful animated digital invitations for weddings, birthdays and
              celebrations — one link your guests will love to open.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3>Explore</h3>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.id === 'home' ? '#/' : `#/${link.id}`}>{link.label}</a>
                </li>
              ))}
              <li><a href="#/privacy">Privacy policy</a></li>
              <li><a href="#/terms">Terms of service</a></li>
            </ul>
          </nav>

          <div>
            <h3>Occasions</h3>
            <ul>
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a href={`#/templates?category=${cat.id}`}>{cat.name} invitations</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Get in touch</h3>
            <ul>
              <li>
                {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
                <a
                  href={whatsappLink('Hello Bytellia Invitations! I have a question about an invitation.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <a href="https://bytellia.com" target="_blank" rel="noreferrer">
                  bytellia.com
                </a>
              </li>
              <li>Serving the UK, USA &amp; worldwide</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Bytellia Invitations. All rights reserved.</span>
          <span className="foot-ornament" aria-hidden="true">✦ ✦ ✦</span>
          <span>Made with care by Bytellia</span>
        </div>
      </div>
    </footer>
  );
}
