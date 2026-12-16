import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import { whatsappLink } from './data/site.js';

// TODO Day 2: replace TemplatesPlaceholder with the full Templates gallery page.
function TemplatesPlaceholder({ onNavigate }) {
  return (
    <main className="placeholder-page container">
      <span className="big-icon" aria-hidden="true">🎨</span>
      <h1>Templates</h1>
      <p>
        Our full template gallery is on its way (Day 2). Wedding, birthday,
        Christmas, New Year, baby shower and corporate designs will live here —
        the team is adding the real template demos.
      </p>
      <a
        className="btn btn-primary"
        href={whatsappLink('Hello Bytellia Invitations! Please show me your invitation templates.')}
        target="_blank"
        rel="noreferrer"
      >
        Ask for templates on WhatsApp
      </a>{' '}
      <button type="button" className="btn btn-ghost" onClick={() => onNavigate('home')}>
        Back to home
      </button>
    </main>
  );
}

// TODO Day 2: replace PricingPlaceholder with the full Pricing page (3 plans, comparison, Buy → WhatsApp).
function PricingPlaceholder({ onNavigate }) {
  return (
    <main className="placeholder-page container">
      <span className="big-icon" aria-hidden="true">💎</span>
      <h1>Pricing</h1>
      <p>
        Essential $29 · Premium $59 · Luxury $99 — one payment per invitation.
        The full pricing page arrives on Day 2; meanwhile the home page shows
        every plan with Buy buttons.
      </p>
      <button type="button" className="btn btn-primary" onClick={() => onNavigate('home')}>
        See plans on the home page
      </button>
    </main>
  );
}

// TODO Day 2: replace HowItWorksPlaceholder with the full How It Works page.
function HowItWorksPlaceholder({ onNavigate }) {
  return (
    <main className="placeholder-page container">
      <span className="big-icon" aria-hidden="true">✉️</span>
      <h1>How It Works</h1>
      <p>
        Pick a design, send your details on WhatsApp, and share one animated
        link with your guests. The full step-by-step page arrives on Day 2.
      </p>
      <button type="button" className="btn btn-primary" onClick={() => onNavigate('home')}>
        Back to home
      </button>
    </main>
  );
}

// TODO Day 3: replace FaqPlaceholder with the full FAQ page.
function FaqPlaceholder({ onNavigate }) {
  return (
    <main className="placeholder-page container">
      <span className="big-icon" aria-hidden="true">💬</span>
      <h1>Frequently Asked Questions</h1>
      <p>
        The full FAQ page arrives on Day 3. For anything urgent, message us on
        WhatsApp and we will reply quickly.
      </p>
      <a
        className="btn btn-primary"
        href={whatsappLink('Hello Bytellia Invitations! I have a question.')}
        target="_blank"
        rel="noreferrer"
      >
        Ask on WhatsApp
      </a>{' '}
      <button type="button" className="btn btn-ghost" onClick={() => onNavigate('home')}>
        Back to home
      </button>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  return (
    <>
      <Navbar page={page} onNavigate={setPage} />
      {page === 'home' && <Home onNavigate={setPage} />}
      {page === 'templates' && <TemplatesPlaceholder onNavigate={setPage} />}
      {page === 'pricing' && <PricingPlaceholder onNavigate={setPage} />}
      {page === 'how-it-works' && <HowItWorksPlaceholder onNavigate={setPage} />}
      {page === 'faq' && <FaqPlaceholder onNavigate={setPage} />}
      <Footer onNavigate={setPage} />
    </>
  );
}
