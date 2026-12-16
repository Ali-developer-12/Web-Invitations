import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import OrderModal from '../components/OrderModal.jsx';
import PlanCard from '../components/PlanCard.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { FAQS, PRICING_PLANS, whatsappLink } from '../data/site.js';
import { ADD_ONS, PLAN_COMPARISON } from '../data/pricing.js';

function CellValue({ value }) {
  if (value === true) return <span className="compare-yes" aria-label="Included">✓</span>;
  if (value === false) return <span className="compare-no" aria-label="Not included">—</span>;
  return <span>{value}</span>;
}

export default function Pricing({ onNavigate }) {
  const [orderPlan, setOrderPlan] = useState(null);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--cyan)' }}>Simple, honest pricing</span>
          <h1>Priced per invitation, not per guest</h1>
          <p>
            Invite 20 people or 500 — the price stays the same. One payment,
            one beautiful link, and no printing or postage costs.
          </p>
          <div className="hero-proof" aria-label="Pricing benefits">
            <span>✓ Free preview first</span>
            <span>✓ No per-guest fees</span>
            <span>✓ Ready in 2–3 days</span>
          </div>
        </div>
      </section>

      <section className="section pricing-page-section">
        <div className="container">
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <Reveal key={plan.id}>
                <PlanCard
                  plan={plan}
                  headingLevel={2}
                  onBuy={setOrderPlan}
                  note="See your preview before you pay."
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="preview-promise">
            <span className="promise-icon" aria-hidden="true">👀</span>
            <div>
              <h2>See it before you pay</h2>
              <p>
                We prepare a preview with your details first. Check the names,
                date and design, ask for tweaks, and only pay when you’re happy
                to share it with guests.
              </p>
            </div>
            <a
              className="btn btn-gold"
              href={whatsappLink('Hello Bytellia Invitations! I would like to see a free invitation preview. My event details are: ')}
              target="_blank"
              rel="noreferrer"
            >
              Request free preview
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section alt-section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Compare plans</span>
            <h2>Everything side by side</h2>
            <p>No surprises — here is exactly what each plan includes.</p>
          </Reveal>

          <div className="compare-wrap" tabIndex="0" aria-label="Scrollable plan comparison table">
            <table className="compare-table">
              <caption className="sr-only">Feature comparison for Essential, Premium and Luxury plans</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {PRICING_PLANS.map((plan) => (
                    <th scope="col" key={plan.id} className={plan.featured ? 'featured-col' : ''}>
                      {plan.name}<span>${plan.price}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLAN_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    <td><CellValue value={row.essential} /></td>
                    <td className="featured-col"><CellValue value={row.premium} /></td>
                    <td><CellValue value={row.luxury} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Reveal className="section-head addons-head">
            <span className="eyebrow">Optional extras</span>
            <h2>Make it even more yours</h2>
            <p>Add these to any plan when you order on WhatsApp.</p>
          </Reveal>
          <div className="addons-grid">
            {ADD_ONS.map((addon) => (
              <Reveal key={addon.id}>
                <article className="addon-card">
                  <span aria-hidden="true">{addon.icon}</span>
                  <h3>{addon.name}</h3>
                  <p>{addon.description}</p>
                  <strong>{addon.price}</strong>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Pricing questions</span>
            <h2>Before you decide</h2>
          </Reveal>
          <FaqAccordion items={FAQS.slice(0, 4)} idPrefix="pricing" />
          <p className="center-actions">
            <button type="button" className="btn btn-ghost" onClick={() => onNavigate('templates')}>
              Browse templates first
            </button>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('builder')}>
              Create a free preview
            </button>
          </p>
        </div>
      </section>
      {orderPlan && <OrderModal plan={orderPlan} onClose={() => setOrderPlan(null)} />}
    </main>
  );
}
