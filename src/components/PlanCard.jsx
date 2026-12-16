// One pricing-plan card, shared by the Home teaser and the Pricing page
// so prices, features and the Buy behaviour can never drift apart.
export default function PlanCard({ plan, headingLevel = 3, onBuy, note }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className={`plan${plan.featured ? ' featured' : ''}`}>
      {plan.featured && <span className="badge">Best value</span>}
      <Heading>{plan.name}</Heading>
      <p className="price">
        ${plan.price} <small>/ invitation</small>
      </p>
      <p className="tagline">{plan.tagline}</p>
      <ul>
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <button
        type="button"
        className={`btn ${plan.featured ? 'btn-gold' : 'btn-primary'}`}
        onClick={() => onBuy(plan)}
        aria-haspopup="dialog"
        aria-label={`Buy the ${plan.name} plan for $${plan.price}`}
      >
        Buy {plan.name}
      </button>
      {note && <p className="plan-note">{note}</p>}
    </article>
  );
}
