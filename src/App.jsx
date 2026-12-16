import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

// Code-split every page: visitors only download the page they open.
const Home = lazy(() => import('./pages/Home.jsx'));
const Templates = lazy(() => import('./pages/Templates.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const HowItWorks = lazy(() => import('./pages/HowItWorks.jsx'));
const Builder = lazy(() => import('./pages/Builder.jsx'));
const Faq = lazy(() => import('./pages/Faq.jsx'));

const PAGE_TITLES = {
  home: 'Bytellia Invitations — Animated Digital Invitations',
  templates: 'Templates — Bytellia Invitations',
  pricing: 'Pricing — Bytellia Invitations',
  'how-it-works': 'How It Works — Bytellia Invitations',
  faq: 'FAQ — Bytellia Invitations',
  builder: 'Create Your Preview — Bytellia Invitations',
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
          {page === 'builder' && <Builder onNavigate={setPage} />}
          {page === 'faq' && <Faq onNavigate={setPage} />}
        </Suspense>
      </div>
      <Footer onNavigate={setPage} />
    </>
  );
}
