import { useMemo, useRef, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { whatsappLink } from '../data/site.js';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faq.js';

export default function Faq({ onNavigate }) {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [openKey, setOpenKey] = useState(FAQ_ITEMS[0].q);
  const tabRefs = useRef([]);

  const tabs = [{ id: 'all', label: 'All questions' }, ...FAQ_CATEGORIES];

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!needle) return true;
      return `${item.q} ${item.a}`.toLowerCase().includes(needle);
    });
  }, [category, query]);

  const categoryLabel = (id) =>
    FAQ_CATEGORIES.find((cat) => cat.id === id)?.label ?? '';

  // Arrow-key navigation for the category tabs (roving tabindex).
  const onTabKeyDown = (event, index) => {
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    setCategory(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Questions, answered</span>
          <h1>Everything you might ask, <em>before you ask</em></h1>
          <p>
            Ordering, previews, payment, RSVP and changes — honest answers in
            plain words. Still unsure? A real person replies on WhatsApp.
          </p>
          <div className="hero-proof" aria-label="Good to know">
            <span>Preview before you pay</span>
            <span>One link for every guest</span>
            <span>Fixes on the same link</span>
          </div>
        </div>
      </section>

      <section className="section templates-section">
        <div className="container">
          <div className="gallery-tools">
            <div className="filter-tabs" role="tablist" aria-label="FAQ categories">
              {tabs.map((tab, index) => (
                <button
                  key={tab.id}
                  ref={(el) => { tabRefs.current[index] = el; }}
                  type="button"
                  role="tab"
                  id={`faq-tab-${tab.id}`}
                  aria-selected={category === tab.id}
                  tabIndex={category === tab.id ? 0 : -1}
                  className={`filter-tab${category === tab.id ? ' active' : ''}`}
                  onClick={() => setCategory(tab.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="search-box">
              <span aria-hidden="true">🔍</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search questions…"
                aria-label="Search frequently asked questions"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  ×
                </button>
              )}
            </div>
          </div>

          <p className="result-count" role="status" aria-live="polite">
            {results.length} {results.length === 1 ? 'question' : 'questions'}
            {category !== 'all' ? ` in ${categoryLabel(category)}` : ''}
            {query.trim() ? ` matching “${query.trim()}”` : ''}
          </p>

          {results.length > 0 ? (
            <div className="faq-list faq-page-list">
              {results.map((item, i) => {
                const panelId = `faq-panel-${i}`;
                const buttonId = `faq-button-${i}`;
                const isOpen = openKey === item.q;
                return (
                  <div className={`faq-item template-enter${isOpen ? ' open' : ''}`} key={item.q} style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                    <h2 className="faq-heading">
                      <button
                        type="button"
                        id={buttonId}
                        className="faq-q"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenKey(isOpen ? null : item.q)}
                      >
                        <span>
                          <span className="faq-cat">{categoryLabel(item.category)}</span>
                          {item.q}
                        </span>
                        <span className="faq-toggle" aria-hidden="true">+</span>
                      </button>
                    </h2>
                    <div className="faq-panel" id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen}>
                      <div className="faq-panel-inner">
                        <p className="faq-a">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <span aria-hidden="true">💬</span>
              <h2>No answer found for that yet</h2>
              <p>
                Try a shorter search, or ask us directly on WhatsApp — we would
                rather answer properly than leave you guessing.
              </p>
              <div className="empty-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => { setQuery(''); setCategory('all'); }}
                >
                  Show all questions
                </button>
                {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
                <a
                  className="btn btn-primary"
                  href={whatsappLink('Hello Bytellia Invitations! I have a question about an invitation.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          )}

          <Reveal className="gallery-note">
            <strong>Want to see your own card first?</strong>
            <span>Build a free sample preview with your names and date — no payment needed.</span>
            <button type="button" className="btn btn-gold" onClick={() => onNavigate('builder')}>
              Create my preview
            </button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
