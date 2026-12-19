import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, whatsappLink } from '../data/site.js';
import { TEMPLATES } from '../data/templates.js';

const FILTERS = [{ id: 'all', name: 'All', icon: '✦' }, ...CATEGORIES];

function categoryFromHash() {
  const query = window.location.hash.split('?')[1] ?? '';
  const id = new URLSearchParams(query).get('category');
  return FILTERS.some((item) => item.id === id) ? id : 'all';
}

export default function Templates() {
  const [filter, setFilter] = useState(categoryFromHash);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('picks');
  const tabRefs = useRef([]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = TEMPLATES.filter((tpl) => {
      const inCategory = filter === 'all' || tpl.category === filter;
      const inSearch =
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.style.toLowerCase().includes(q) ||
        tpl.categoryName.toLowerCase().includes(q);
      return inCategory && inSearch;
    });
    if (sort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'category') return [...list].sort((a, b) => a.categoryName.localeCompare(b.categoryName));
    return list;
  }, [filter, query, sort]);

  // Footer occasion links (/#/templates?category=wedding) land pre-filtered,
  // and changing the filter updates the shareable URL without a page jump.
  useEffect(() => {
    const onHashChange = () => setFilter(categoryFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const chooseFilter = (id) => {
    setFilter(id);
    const target = id === 'all' ? '#/templates' : `#/templates?category=${id}`;
    if (window.location.hash !== target) {
      window.history.replaceState(null, '', target);
    }
  };

  const onTabKeyDown = (event, index) => {
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % FILTERS.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + FILTERS.length) % FILTERS.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = FILTERS.length - 1;
    if (next === null) return;
    event.preventDefault();
    chooseFilter(FILTERS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Template gallery</span>
          <h1>Find a style that feels like <em>your celebration</em></h1>
          <p>
            Browse by occasion or search by mood. Every design becomes your own
            animated link — with your names, photos, venue, countdown and RSVP.
          </p>
        </div>
      </section>

      <section className="section templates-section">
        <div className="container">
          <div className="gallery-tools">
            <div className="filter-tabs" role="tablist" aria-label="Filter templates by occasion">
              {FILTERS.map((item, index) => (
                <button
                  key={item.id}
                  ref={(el) => { tabRefs.current[index] = el; }}
                  type="button"
                  role="tab"
                  id={`template-tab-${item.id}`}
                  aria-selected={filter === item.id}
                  aria-controls="template-results"
                  tabIndex={filter === item.id ? 0 : -1}
                  className={`filter-tab${filter === item.id ? ' active' : ''}`}
                  onClick={() => chooseFilter(item.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span aria-hidden="true">{item.icon}</span> {item.name}
                </button>
              ))}
            </div>

            <label className="search-box">
              <span className="sr-only">Search templates</span>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search elegant, floral, modern…"
                autoComplete="off"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear template search">
                  ×
                </button>
              )}
            </label>
            <label className="sort-box">
              Sort
              <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort templates">
                <option value="picks">Our picks first</option>
                <option value="name">Name A–Z</option>
                <option value="category">By occasion</option>
              </select>
            </label>
          </div>

          <p className="result-count" aria-live="polite">
            Showing {visible.length} of {TEMPLATES.length} styles
            {filter !== 'all' && ` for ${FILTERS.find((item) => item.id === filter)?.name}`}
            {query.trim() && ` matching “${query.trim()}”`}
          </p>

          <div
            id="template-results"
            role="tabpanel"
            aria-labelledby={`template-tab-${filter}`}
          >
            {visible.length > 0 ? (
              <div className="cards-grid template-grid">
                {visible.map((tpl, index) => (
                  <article
                    className="card template-card template-enter"
                    key={tpl.id}
                    style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
                  >
                    <div className={`template-art ${tpl.art}`} aria-hidden="true">
                      <div className="template-art-inner">
                        <span className="template-art-icon">{tpl.icon}</span>
                        <span>{tpl.line}</span>
                        <small>{tpl.style}</small>
                      </div>
                    </div>
                    <div className="template-body">
                      <span className="tag">{tpl.categoryName}</span>
                      <p className="template-badge">From $29 · Ready in 2–3 days</p>
                      <h2>{tpl.name}</h2>
                      <p>{tpl.description}</p>
                      {tpl.demo ? (
                        <a
                          className="btn btn-ghost template-preview"
                          href={tpl.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Preview the ${tpl.name} ${tpl.categoryName} template`}
                        >
                          Preview template ↗
                        </a>
                      ) : (
                        <p className="demo-note">
                          Live demo arriving soon — order this style and we will build it around your event.
                        </p>
                      )}
                      {/* TODO: WHATSAPP_NUMBER in src/data/site.js is a placeholder — replace with the real number. */}
                      <a
                        className="btn btn-primary template-order"
                        href={whatsappLink(
                          `Hello Bytellia Invitations! I like the ${tpl.name} ${tpl.categoryName.toLowerCase()} invitation style. Please help me order this style. My event details are: `,
                        )}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Order the ${tpl.name} ${tpl.categoryName} style on WhatsApp`}
                      >
                        Order this style
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state" role="status">
                <span aria-hidden="true">✉️</span>
                <h2>No styles match that search yet</h2>
                <p>Try a different word, or tell us the mood you want — custom designs are available.</p>
                <div className="empty-actions">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => { setQuery(''); chooseFilter('all'); }}
                  >
                    Clear search & filters
                  </button>
                  <a
                    className="btn btn-primary"
                    href={whatsappLink('Hello Bytellia Invitations! I am looking for a custom invitation style. My event is: ')}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ask for a custom style
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="gallery-note">
            <strong>Can’t see your exact idea?</strong>
            <span>Send us your colours, theme or inspiration on WhatsApp and we’ll design around it.</span>
            <a
              href={whatsappLink('Hello Bytellia Invitations! I have an invitation design idea I would like to discuss.')}
              target="_blank"
              rel="noreferrer"
            >
              Chat with us →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}