import { Check, Landmark } from "lucide-react";
import { Access } from "./actions";
import { Inr } from "./money";
import { pilotFeatures, plannedTripPrice, visaFeeContext } from "./pricing";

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
        <p>One price per trip, in rupees. No subscription.</p>
      </div>
      <div className="pricing-grid">
        <article className="pricing-card pricing-pilot" aria-labelledby="pilot-title">
          <span className="pricing-tag">Today</span>
          <h3 id="pilot-title" className="pricing-price">
            <strong>Free</strong> <span>during the pilot</span>
          </h3>
          <p>Plan your trip, check your dates and download your itinerary and checklist at no cost.</p>
          <Access app={app} />
        </article>
        <article className="pricing-card" aria-labelledby="planned-title">
          <span className="pricing-tag pricing-tag-muted">After the pilot · planned</span>
          <h3 id="planned-title" className="pricing-price">
            <strong>
              <span className="currency rupee">₹</span>
              {plannedTripPrice.amountInr.toLocaleString("en-IN")}
            </strong>{" "}
            <span>per trip · up to {plannedTripPrice.travellers} travellers</span>
          </h3>
          <p>
            One payment per trip, not per person and not a subscription. This is a planned price: you won’t be charged
            during the pilot, and checkout isn’t available yet.
          </p>
        </article>
      </div>
      <div className="pricing-detail">
        <div>
          <h3>Included in the pilot</h3>
          <ul>
            {pilotFeatures.map((feature) => (
              <li key={feature}><Check size={18} aria-hidden /> {feature}</li>
            ))}
          </ul>
        </div>
        <p className="pricing-fees">
          <Landmark size={20} aria-hidden />
          <span>
            <Inr>{visaFeeContext}</Inr>
          </span>
        </p>
      </div>
    </section>
  );
}
