import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Reveal from '../components/Reveal.jsx';
import { PRICING_PLANS, whatsappLink } from '../data/site.js';
import { TEMPLATES } from '../data/templates.js';

export default function Pricing({ onNavigate }) {
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const reduceMotion = Boolean(useReducedMotion());
  const initialTemplateId = params.get('template') || '';
  const [templateId, setTemplateId] = useState(initialTemplateId);
  const [packageId, setPackageId] = useState(params.get('package') || 'standard');

  const selectedTemplate = useMemo(
    () => TEMPLATES.find((template) => template.id === templateId),
    [templateId],
  );

  const orderLink = (plan) => {
    const templateText = selectedTemplate
      ? ` I am interested in the ${selectedTemplate.name} design.`
      : ' I have not selected a template yet.';
    const message = `Hello Bytellia, I would like to order the ${plan.name} digital invitation package ($${plan.price}).${templateText} Please guide me through the next steps.`;
    return whatsappLink(message);
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Let's Get Started</p>
            <h1>Choose a package and begin on WhatsApp.</h1>
            <p>Select a design if you have one in mind. You can also begin without a template.</p>
          </Reveal>
        </div>
      </section>

      <section className="section selection-pricing">
        <div className="container">
          <Reveal>
            <div className="selection-panel">
              <label>
                <span>Selected template</span>
                <select value={templateId} onChange={(event) => setTemplateId(event.target.value)}>
                  <option value="">No template selected</option>
                  {TEMPLATES.map((template) => (
                    <option value={template.id} key={template.id}>{template.name}</option>
                  ))}
                </select>
              </label>
              <button type="button" className="text-link" onClick={() => onNavigate('templates')}>
                Browse templates
              </button>
            </div>
          </Reveal>

          <div className="pricing-grid">
            {PRICING_PLANS.map((plan, index) => (
              <Reveal className="pricing-wrap" delay={index * 100} key={plan.id}>
                <motion.article
                  className={`pricing-card package-${plan.id}${packageId === plan.id ? ' selected' : ''}`}
                  whileHover={reduceMotion ? undefined : { y: -8, rotateX: 1.2, rotateY: index === 1 ? 0 : index === 0 ? 1 : -1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                  aria-label={`${plan.name} package, $${plan.price}`}
                >
                  <p className="plan-name">{plan.name}</p>
                  <p className="plan-price">${plan.price}</p>
                  <p>{plan.tagline}</p>
                  <ul>
                    {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setPackageId(plan.id)}
                    aria-pressed={packageId === plan.id}
                  >
                    Select {plan.name}
                  </button>
                  <a
                    className="btn btn-secondary"
                    href={orderLink(plan)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Order on WhatsApp
                  </a>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">What happens next</p>
            <h2>Simple from selection to shareable link.</h2>
          </Reveal>
          <ol className="process-grid">
            {[
              ['Choose a package', 'Compare the three options.'],
              ['Select a design', 'Choose a template or begin without one.'],
              ['Contact Bytellia', 'Send the prefilled WhatsApp message.'],
              ['Share event details', 'Confirm names, date, venue and details.'],
              ['Invitation creation', 'Bytellia personalises the digital invitation.'],
              ['Receive the link', 'Review and receive the finished invitation.'],
              ['Share it freely', 'Send the link to anyone you choose.'],
            ].map(([title, text], index) => (
              <motion.li
                key={title}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.055 }}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h2>{title}</h2>
                <p>{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
