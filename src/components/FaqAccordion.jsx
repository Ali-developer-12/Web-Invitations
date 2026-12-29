import { useState } from 'react';

// Shared FAQ accordion (Home teaser + Pricing questions).
// `idPrefix` keeps button/panel ids unique per page.
export default function FaqAccordion({ items, idPrefix }) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div className="faq-list">
      {items.map((faq, i) => {
        const panelId = `${idPrefix}-faq-panel-${i}`;
        const buttonId = `${idPrefix}-faq-button-${i}`;
        const isOpen = openIndex === i;
        return (
          <div className={`faq-item${isOpen ? ' open' : ''}`} key={faq.q}>
            <h3 className="faq-heading">
              <button
                type="button"
                id={buttonId}
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
              >
                {faq.q}
                <span className="faq-toggle" aria-hidden="true">+</span>
              </button>
            </h3>
            <div className="faq-panel" id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen}>
              <div className="faq-panel-inner">
                <p className="faq-a">{faq.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
