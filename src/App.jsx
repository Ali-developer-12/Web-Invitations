import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { whatsappLink } from './data/site.js';

// Code-split every page: visitors only download the page they open.
const Home = lazy(() => import('./pages/Home.jsx'));
const Templates = lazy(() => import('./pages/Templates.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const HowItWorks = lazy(() => import('./pages/HowItWorks.jsx'));

const PAGE_TITLES = {
  home: 'Bytellia Invitations — Animated Digital Invitations',
  templates: 'Templates — Bytellia Invitations',
  pricing: 'Pricing — Bytellia Invitations',
  'how-it-works': 'How It Works — Bytellia Invitations',
  faq: 'FAQ — Bytellia Invitations',
};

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

function PageSkeleton() {
  return (
    <main className="page-skeleton container" aria-label="Loading page" aria-busy="true">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line short" />
      <div className="skeleton-grid">
        <div className="skeleton skeleton-card" />
        <div className="skeleton skeleton-card" />
        <div className="skeleton skeleton-card" />
      </div>
      <span className="sr-only" role="status">Loading…</span>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState('home');
  const contentRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    contentRef.current?.focus({ preventScroll: true });
  }, [page]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar page={page} onNavigate={setPage} />
      <div id="main-content" ref={contentRef} tabIndex="-1" className="page-enter" key={page}>
        <Suspense fallback={<PageSkeleton />}>
          {page === 'home' && <Home onNavigate={setPage} />}
          {page === 'templates' && <Templates onNavigate={setPage} />}
          {page === 'pricing' && <Pricing onNavigate={setPage} />}
          {page === 'how-it-works' && <HowItWorks onNavigate={setPage} />}
          {page === 'faq' && <FaqPlaceholder onNavigate={setPage} />}
        </Suspense>
      </div>
      <Footer onNavigate={setPage} />
    </>
  );
}
