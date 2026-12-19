import { ArrowUpRight, Check } from "lucide-react";
import { pilotFeatures, plans } from "./pricing";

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
        <p>Planned monthly subscriptions · Prices in USD</p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article className="pricing-card" key={plan.name}>
            <h3>{plan.name}</h3>
            <p className="pricing-price">
              <strong>${plan.monthlyPrice}</strong>
              <span>/ month</span>
            </p>
            <p className="pricing-status">Planned subscription</p>
          </article>
        ))}
      </div>
      <div className="pricing-detail">
        <div>
          <h3>Explore the current pilot</h3>
          <ul>
            {pilotFeatures.map((feature) => (
              <li key={feature}><Check size={18} aria-hidden /> {feature}</li>
            ))}
          </ul>
          <a href={app ? app + "/#pricing" : "#sample"} className="btn btn-primary">
            {app ? "View plans in Gateleaf" : "Try the sample trip"}
            <ArrowUpRight size={18} aria-hidden />
          </a>
        </div>
        <div className="pricing-availability">
          <h3>Checkout is not available yet.</h3>
          <p>
            Paid plans cannot be activated. Plan inclusions will be confirmed before
            checkout opens. {app
              ? "Current pilot access continues without choosing a plan. Start with a guest checklist, or sign in for AI review and saved trips."
              : "Try the sample trip with fictional bookings to explore Gateleaf while workspace access is in preview."}
          </p>
        </div>
      </div>
    </section>
  );
}
