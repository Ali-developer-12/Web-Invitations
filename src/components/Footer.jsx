import { CATEGORIES, NAV_LINKS, whatsappLink } from '../data/site.js';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo" aria-hidden="true">
              <span className="logo-mark">✉️</span>
              <span>
                bytellia
                <small>Invitations</small>
              </span>
            </div>
            <p style={{ marginTop: 16 }}>
              Beautiful animated digital invitations for weddings, birthdays and
              celebrations — one link your guests will love to open.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3>Explore</h3>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button type="button" className="linklike" onClick={() => onNavigate(link.id)}>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3>Occasions</h3>
            <ul>
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button type="button" className="linklike" onClick={() => onNavigate('templates')}>
                    {cat.name} invitations
                  </button>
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
          <span>Made with care by Bytellia</span>
        </div>
      </div>
    </footer>
  );
}
