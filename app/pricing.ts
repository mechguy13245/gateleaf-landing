// Planned pilot pricing, mirroring the app (gateleaf-app src/lib/pricing.ts,
// decisions GL-054 and LD-003). Nothing is charged today and checkout is not
// available. Change the planned price here; every mention on the site reads it.
export const plannedTripPrice = {
  amountInr: 799,
  travellers: 4,
} as const;

export function formatInr(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}

// Approximate government + VFS cost per applicant: ₹500 visa fee and ₹800 VFS
// service charge, checked 19 December 2026. Context only; travellers pay it to
// VFS, never to Gateleaf.
export const visaFeeContext = "Visa fees are separate: about ₹1,300 per person, paid at VFS.";

export const plannedPrice = `${formatInr(plannedTripPrice.amountInr)} per trip for up to ${plannedTripPrice.travellers} travellers`;

export const pilotFeatures = [
  "Plan your Japan trip with AI",
  "Check flight and hotel dates",
  "Prepare your Japan visa itinerary (Schedule of Stay)",
  "Track each traveller’s checklist",
] as const;
