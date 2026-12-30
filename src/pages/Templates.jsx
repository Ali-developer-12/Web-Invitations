import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Reveal from '../components/Reveal.jsx';
import InvitationArtwork from '../components/InvitationArtwork.jsx';
import { TEMPLATES } from '../data/templates.js';
import '../invitation.css';

export default function Templates({ onNavigate }) {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const reduceMotion = Boolean(useReducedMotion());
  const categories = ['all', ...new Set(TEMPLATES.map((template) => template.category))];
  const heroTemplates = ['blush-garden', 'royal-burgundy', 'lake-terrace']
    .map((id) => TEMPLATES.find((template) => template.id === id))
    .filter((template) => template?.previewImage);

  const visible = useMemo(() => TEMPLATES.filter((template) => {
    const matchesCategory = category === 'all' || template.category === category;
    const haystack = `${template.name} ${template.categoryName} ${template.style}`.toLowerCase();
    return matchesCategory && haystack.includes(query.trim().toLowerCase());
  }), [category, query]);

  return (
    <main>
      <section className="page-hero template-page-hero">
        <div className="container template-page-heading">
          <Reveal>
            <p className="eyebrow">Invitation collection</p>
            <h1>Find the design that feels like your event.</h1>
          </Reveal>
          <Reveal className="template-page-side" delay={120}>
            <p>Browse the existing collection. Every finished design can be personalized and delivered as a shareable invitation link.</p>
            <div className="template-hero-composition" aria-hidden="true">
              {heroTemplates.map((template, index) => (
                <motion.img
                  key={template.id}
                  className={`template-hero-${['left', 'center', 'right'][index]}`}
                  src={template.previewImage}
                  alt=""
                  width="390"
                  height="844"
                  loading="eager"
                  fetchpriority={index === 1 ? 'high' : 'auto'}
                  decoding="async"
                  initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.15 + index * 0.08 }}
                  whileHover={reduceMotion ? undefined : { y: -8, rotateY: index === 1 ? 0 : index === 0 ? 5 : -5 }}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section template-gallery-section">
        <div className="container">
          <Reveal className="gallery-toolbar">
            <div className="category-filter" role="group" aria-label="Filter templates by occasion">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={category === item ? 'active' : ''}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item === 'all' ? 'All' : item.replace('-', ' ')}
                </button>
              ))}
            </div>
            <label className="template-search">
              <span>Search</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Name or style"
              />
            </label>
          </Reveal>

          <p className="result-count" aria-live="polite">
            {visible.length} of {TEMPLATES.length} designs
          </p>

          {visible.length ? (
            <div className="gallery-grid">
              {visible.map((template, index) => (
                <Reveal className="gallery-card-wrap" delay={Math.min(index, 8) * 45} key={template.id}>
                  <motion.article
                    className="template-card gallery-card"
                    whileHover={reduceMotion ? undefined : { y: -8, rotateX: 1.5, rotateY: index % 2 ? 1 : -1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                  >
                    <div className="template-card-preview gallery-preview">
                      {template.experience ? (
                        <InvitationArtwork experience={template.experience} compact />
                      ) : template.previewImage ? (
                        <img
                          src={template.previewImage}
                          alt={`${template.name} invitation preview`}
                          width="390"
                          height="844"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="template-placeholder" role="img" aria-label={`${template.name} preview is not available yet`}>
                          <span>Visual preview coming soon</span>
                          <strong>{template.name}</strong>
                        </div>
                      )}
                    </div>
                    <div className="template-card-body">
                      <p className="template-category">{template.categoryName}</p>
                      <h2>{template.name}</h2>
                      <p>{template.description}</p>
                      <div className="card-actions">
                        {template.experience ? (
                          <a className="btn btn-secondary" href={template.previewRoute}>
                            Preview invitation
                          </a>
                        ) : template.demo ? (
                          <a
                            className="btn btn-secondary"
                            href={template.demo}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Open preview
                          </a>
                        ) : null}
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => onNavigate(`started?template=${encodeURIComponent(template.id)}&templateName=${encodeURIComponent(template.name)}`)}
                        >
                          Choose design
                        </button>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No designs match this search.</h2>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setQuery(''); setCategory('all'); }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
