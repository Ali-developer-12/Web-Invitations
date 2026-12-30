import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Templates = lazy(() => import('./pages/Templates.jsx'));
const Started = lazy(() => import('./pages/Pricing.jsx'));
const Invitation = lazy(() => import('./pages/Invitation.jsx'));
const HaveliDusk = lazy(() => import('./templates/wedding/HaveliDusk.jsx'));

const PAGE_META = {
  home: {
    title: 'Bytellia Digital Invitations',
    description: 'Animated and 3D digital invitations, personalised by Bytellia and shared with one link.',
  },
  templates: {
    title: 'Invitation Templates | Bytellia',
    description: 'Browse Bytellia digital invitation designs for weddings, birthdays and celebrations.',
  },
  started: {
    title: "Let's Get Started | Bytellia",
    description: 'Choose a Bytellia digital invitation package and start an order on WhatsApp.',
  },
  invite: {
    title: 'Invitation Preview | Bytellia',
    description: 'Open a sample Bytellia digital invitation.',
  },
  haveli: {
    title: 'Haveli Dusk Wedding Invitation | Bytellia',
    description: 'Envelope-opening haveli wedding invitation with layered scenes, music and RSVP.',
  },
};

function pageFromHash() {
  const id = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  if (!id || id === 'home') return 'home';
  if (id === 'templates') return 'templates';
  if (id === 'started' || id === 'pricing' || id === 'lets-get-started') return 'started';
  if (id === 'invite') return 'invite';
  if (id === 'haveli' || id === 'haveli-dusk') return 'haveli';
  return 'home';
}

function PageSkeleton() {
  return (
    <main className="page-skeleton" aria-label="Loading page" aria-busy="true">
      <div className="skeleton-block" />
      <span className="sr-only" role="status">Loading</span>
    </main>
  );
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const page = pageFromHash(hash);
  const contentRef = useRef(null);
  const previousHash = useRef(hash);
  const reduceMotion = Boolean(useReducedMotion());
  const isInvitationView = page === 'invite' || page === 'haveli';

  const navigate = (target) => {
    const [id, query] = target.split('?');
    const hash = id === 'home' ? '#/' : `#/${id}${query ? `?${query}` : ''}`;
    window.location.hash = hash;
  };

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[page];
    if (!isInvitationView) document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [page, isInvitationView]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (previousHash.current !== hash) contentRef.current?.focus({ preventScroll: true });
    previousHash.current = hash;
  }, [hash]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href={isInvitationView ? '#invite-main' : '#main-content'}>Skip to content</a>
      {!isInvitationView && <Navbar page={page} onNavigate={navigate} />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          id="main-content"
          ref={contentRef}
          tabIndex="-1"
          key={isInvitationView ? window.location.hash : page}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
        >
          <ErrorBoundary>
            <Suspense fallback={<PageSkeleton />}>
              {page === 'home' && <Home onNavigate={navigate} />}
              {page === 'templates' && <Templates onNavigate={navigate} />}
              {page === 'started' && <Started onNavigate={navigate} />}
              {page === 'invite' && <Invitation onNavigate={navigate} />}
              {page === 'haveli' && <HaveliDusk />}
            </Suspense>
          </ErrorBoundary>
        </motion.div>
      </AnimatePresence>
      {!isInvitationView && <Footer onNavigate={navigate} />}
    </MotionConfig>
  );
}