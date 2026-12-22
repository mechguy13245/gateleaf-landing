import { ArrowRight, Check, Info, Landmark } from "lucide-react";
import { checkoutNote, formatUsd, planFeatures, plans, visaFeeContext } from "./pricing";

export function PricingSection({ app }: { app: string | null }) {
  return (
    <section id="pricing" className="wrap pricing" aria-labelledby="pricing-title">
      <div className="pricing-heading">
        <span className="kicker">
          <span className="dash" /> Pricing
        </span>
        <h2 id="pricing-title">
          Plan the trip.<br /><em>Know the price.</em>
        </h2>
        <p>Monthly plans in US dollars. The same tools on every plan.</p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article
            key={plan.key}
            className={plan.featured ? "pricing-card pricing-featured" : "pricing-card"}
            aria-labelledby={`plan-${plan.key}`}
          >
            <div className="pricing-plan-heading">
              <h3 id={`plan-${plan.key}`}>{plan.name}</h3>
              {plan.featured && <span className="pricing-tag">Featured plan</span>}
            </div>
            <p className="pricing-description">{plan.description}</p>
            <p className="pricing-price">
              <strong>{formatUsd(plan.priceUsd)}</strong>
              <span>/month</span>
            </p>
            <p className="pricing-billing">Monthly plan · US dollars</p>
            <a
              href={`${app ?? "https://gateleaf-app.vercel.app"}/billing/start?plan=${plan.key}`}
              className={plan.featured ? "btn btn-primary" : "btn btn-outline"}
            >
              Checkout {plan.name} <ArrowRight size={19} aria-hidden />
            </a>
            <div className="pricing-includes">
              <h4>Included with every plan:</h4>
              <ul>
                {planFeatures.map((feature) => (
                  <li key={feature}>
                    <Check size={17} aria-hidden /> {feature}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="pricing-notes">
        <p>
          <Info size={20} aria-hidden />
          <span>{checkoutNote}</span>
        </p>
        <p>
          <Landmark size={20} aria-hidden />
          <span>{visaFeeContext}</span>
        </p>
      </div>

      <h2>Buy credits</h2>
      <p>One-time credit packs in USD.</p>
      <div className="pricing-grid">
        {[[100, "$9.99"], [500, "$49.99"], [1000, "$99.99"]].map(([credits, price]) => (
          <article className="pricing-card" key={credits}>
            <h3>{Number(credits).toLocaleString("en-US")} credits</h3>
            <p><strong>{price} USD</strong></p>
            <a className="btn btn-outline" href={`${app ?? "https://gateleaf-app.vercel.app"}/billing/start?plan=credit-${credits}`}>
              Buy {Number(credits).toLocaleString("en-US")} credits
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
