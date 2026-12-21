// Monthly plans in US dollars, the same plans and prices as VidLash and
// Siftwake (decision LD-007, mirrored in the app's GL-059). Change a price here; every
// mention on the site reads it.
export const plans = [
  {
    key: "starter",
    name: "Starter",
    priceUsd: 99,
    featured: false,
    description: "For a couple or a family planning their Japan trip.",
  },
  {
    key: "business",
    name: "Business",
    priceUsd: 499,
    featured: true,
    description: "For frequent travellers and groups planning several trips.",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    priceUsd: 999,
    featured: false,
    description: "For travel agents and companies preparing many visa files.",
  },
] as const;

export function formatUsd(amount: number) {
  return "$" + amount.toLocaleString("en-US");
}

export const lowestPrice = formatUsd(Math.min(...plans.map((plan) => plan.priceUsd)));

// "Starter $99, Business $499 and Enterprise $999 a month"
export const planPrices =
  plans
    .map((plan, index) => `${index === plans.length - 1 ? "and " : ""}${plan.name} ${formatUsd(plan.priceUsd)}`)
    .join(", ")
    .replace(/, and /, " and ") + " a month";

export const checkoutNote = "Review your plan and confirm availability in the app. Prices are in US dollars. Paid subscriptions renew monthly and can be cancelled from billing.";

// The government visa fee and VFS service charge per applicant (₹500 and ₹800,
// checked 19 December 2026) at the ECB reference rate of 18 December 2026
// (₹92.31 to the dollar). Context only: travellers pay it to VFS, never to
// Gateleaf.
export const visaFeeContext = "Visa fees are separate: about $14 per person, paid at VFS.";

export const planFeatures = [
  "Plan your Japan trip with AI",
  "Check flight and hotel dates",
  "Prepare your Japan visa itinerary (Schedule of Stay)",
  "Track each traveller’s checklist",
] as const;
