// Facts repeated across the FAQ, the privacy policy and the terms. Each one
// must match the app's documented behaviour (gateleaf-app README,
// docs/operations.md and docs/decisions.md); see LD-004 in docs/decisions.md.
export const effectiveDate = "20 December 2026";
export const effectiveDateTime = "2026-12-20";

// The hosted app names its configured processor before anything is sent, and
// this site describes the hosted app. Hosted production runs
// AI_PROVIDER=anthropic (gateleaf-app docs/operations.md; the live /api/plan
// reported "anthropic" on 20 December 2026), so the app says "Anthropic".
// Local development may use Amazon Bedrock instead. Keep this in step with the
// hosted AI_PROVIDER setting.
export const aiService = "Anthropic";
export const aiModels = "the Claude AI models";

export const retention =
  "Saved trips are kept until 30 days after your trip ends (and at least 30 days after your last change), or 90 days after your last change if your trip has no dates yet.";
export const guestDrafts = "Guest drafts stay in that browser tab for up to 24 hours.";
export const checklistScope =
  "The checklist currently covers VFS New Delhi applicants only: self-funded adults with ordinary Indian passports, applying for tourism without a guarantor.";
export const sharedTrips =
  "While the organizer shares the trip, invited travellers can see the plan, flights, hotels and itinerary, read-only. Each person’s documents and checklist stay private.";
