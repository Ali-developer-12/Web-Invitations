import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { whatsappLink } from './data/site.js';

// Code-split every page: visitors only download the page they open.
const Home = lazy(() => import('./pages/Home.jsx'));
const Templates = lazy(() => import('./pages/Templates.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const HowItWorks = lazy(() => import('./pages/HowItWorks.jsx'));
const Builder = lazy(() => import('./pages/Builder.jsx'));
const Faq = lazy(() => import('./pages/Faq.jsx'));
const Legal = lazy(() => import('./pages/Legal.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

const PAGE_META = {
  home: {
    title: 'Bytellia Invitations — Animated Digital Invitations',
    description:
      'Beautiful animated digital invitations for weddings, birthdays, baby showers, Christmas, New Year and corporate events. One shareable link, RSVP tracking, ready in days.',
  },
  templates: {
    title: 'Templates — Bytellia Invitations',
    description:
      'Browse animated invitation styles for weddings, birthdays, Christmas, New Year, baby showers and corporate events. Order any style on WhatsApp.',
  },
  builder: {
    title: 'Create Your Preview — Bytellia Invitations',
    description:
      'Build a free sample preview of your animated invitation with your names, date and venue. Tap the envelope to open it, then order on WhatsApp.',
  },
  pricing: {
    title: 'Pricing — Bytellia Invitations',
    description:
      'Simple per-invitation pricing from $29. Invite 20 guests or 500 for the same price, with a free preview before you pay.',
  },
  'how-it-works': {
    title: 'How It Works — Bytellia Invitations',
    description:
      'Pick a design, share your details on WhatsApp, approve your preview, then send one link to every guest and watch RSVPs arrive.',
  },
  faq: {
    title: 'FAQ — Bytellia Invitations',
    description:
      'Answers about ordering, free previews, payment, RSVP, guest links and making changes to your animated invitation.',
  },
  privacy: {
    title: 'Privacy Policy — Bytellia Invitations',
    description: 'How Bytellia Invitations handles your details and your guests’ RSVP replies.',
  },
  terms: {
    title: 'Terms of Service — Bytellia Invitations',
    description: 'Plain-English terms for ordering an animated invitation from Bytellia Invitations.',
  },
  'not-found': {
    title: 'Page Not Found — Bytellia Invitations',
    description: 'This page could not be found. Browse templates, pricing and the free preview builder.',
  },
};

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

const PAGES = Object.keys(PAGE_META);

// Hash routing: every page has a shareable link (/#/pricing, /#/builder),
// the back button works, and unknown links land on a real 404 page.
// A query after the page (/#/templates?category=wedding) is allowed.
function pageFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const id = raw.split('?')[0];
  if (id === '') return 'home';
  return PAGES.includes(id) ? id : 'not-found';
}

export default function App() {
  const [page, setPage] = useState(pageFromHash);
  const contentRef = useRef(null);
  const firstRender = useRef(true);
  const scrollPositions = useRef({});

  // Keep the URL in sync so every page has a shareable link.
  const navigate = (id) => {
    const target = id === 'home' ? '#/' : `#/${id}`;
    if (window.location.hash === target) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = id === 'home' ? '/' : `/${id}`;
  };

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#main-content') return;
      setPage(pageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[page] || PAGE_META.home;
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description);
    if (firstRender.current) {
      firstRender.current = false;
      return undefined;
    }
    // Restore where the visitor left a page (back button), else start at top.
    const saved = scrollPositions.current[page];
    window.scrollTo({ top: saved ?? 0, behavior: 'auto' });
    contentRef.current?.focus({ preventScroll: true });
    return () => {
      scrollPositions.current[page] = window.scrollY;
    };
  }, [page]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar page={page} onNavigate={navigate} />
      <div id="main-content" ref={contentRef} tabIndex="-1" className="page-enter" key={page}>
        <ErrorBoundary>
          <Suspense fallback={<PageSkeleton />}>
            {page === 'home' && <Home onNavigate={navigate} />}
            {page === 'templates' && <Templates onNavigate={navigate} />}
            {page === 'pricing' && <Pricing onNavigate={navigate} />}
            {page === 'how-it-works' && <HowItWorks onNavigate={navigate} />}
            {page === 'builder' && <Builder onNavigate={navigate} />}
            {page === 'faq' && <Faq onNavigate={navigate} />}
            {page === 'privacy' && <Legal kind="privacy" />}
            {page === 'terms' && <Legal kind="terms" />}
            {page === 'not-found' && <NotFound />}
          </Suspense>
        </ErrorBoundary>
      </div>
      <Footer onNavigate={navigate} />
      {/* Mobile conversion bar: the two actions visitors actually want.
          Hidden on the builder, which has its own sticky toggle + order CTA. */}
      {page !== 'builder' && (
        <div className="mobile-cta-bar" aria-label="Quick actions">
          <a className="btn btn-gold" href="#/builder">Free preview</a>
          <a
            className="btn btn-primary"
            href={whatsappLink('Hello Bytellia Invitations! I would like an animated invitation for my event.')}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
        </div>
      )}
    </>
  );
}
