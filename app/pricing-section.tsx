import { ArrowRight, Info, Landmark } from "lucide-react";
import { PricingCard } from "@/components/ui/pricing-card";
import { PricingSection as PricingGrid } from "@/components/ui/pricing-section";
import {
  checkoutNote,
  formatUsd,
  planFeatures,
  plans,
  visaFeeContext,
} from "./pricing";

export function PricingSection({ app }: { app: string | null }) {
  return (
    <section
      id="pricing"
      className="wrap pricing"
      aria-labelledby="pricing-title"
    >
      <div className="pricing-heading">
        <span className="kicker">
          <span className="dash" /> Pricing
        </span>
        <h2 id="pricing-title">
          Plan the trip.
          <br />
          <em>Know the price.</em>
        </h2>
        <p>Monthly plans in US dollars. The same tools on every plan.</p>
      </div>
      <div className="pricing-offers">
        <PricingGrid>
          {plans.map((plan) => (
            <PricingCard
              key={plan.key}
              name={plan.name}
              price={formatUsd(plan.priceUsd)}
              period="USD / month"
              description={plan.description}
              features={planFeatures}
              badge={plan.featured ? "Recommended" : undefined}
              action={
                <a
                  href={`${app ?? "https://app.gateleaf.org"}/billing/start?plan=${plan.key}`}
                  className={plan.featured ? "btn btn-primary" : "btn btn-outline"}
                  aria-label={`Get started with ${plan.name}`}
                >
                  Get started <ArrowRight size={19} aria-hidden="true" />
                </a>
              }
            />
          ))}
        </PricingGrid>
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
    </section>
  );
}
