import { CATEGORIES, NAV_LINKS, whatsappLink } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#/" aria-label="Bytellia Invitations — go to home page">
              <span className="logo-mark">✉️</span>
              <span>
                bytellia
                <small>Invitations</small>
              </span>
            </a>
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
          <span>Made with care by Bytellia</span>
        </div>
      </div>
    </footer>
  );
}
