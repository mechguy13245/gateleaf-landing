import test from "node:test";
import assert from "node:assert/strict";
import { aiService, checklistScope, effectiveDate, guestDrafts, retention, sharedTrips } from "../app/legal.ts";
import { email } from "../app/contact.ts";

// These statements are published in the privacy policy, terms and FAQ. They
// must match the app's documented behaviour; see LD-004.
test("the policies name the AI processor, retention rule and guest-draft limit", () => {
  assert.equal(aiService, "Anthropic");
  assert.equal(
    retention,
    "Saved trips are kept until 30 days after your trip ends (and at least 30 days after your last change), or 90 days after your last change if your trip has no dates yet.",
  );
  assert.match(guestDrafts, /browser tab for up to 24 hours/);
});

test("shared trips show the plan but keep documents and checklists private", () => {
  assert.match(sharedTrips, /plan, flights, hotels and itinerary/);
  assert.match(sharedTrips, /documents and checklist stay private/);
});

test("the checklist scope is VFS New Delhi only", () => {
  assert.match(checklistScope, /VFS New Delhi applicants only/);
  assert.match(checklistScope, /without a guarantor/);
});

test("the effective date and contact are the published ones", () => {
  assert.equal(effectiveDate, "20 December 2026");
  if (!process.env.NEXT_PUBLIC_CONTACT_EMAIL) assert.equal(email, "team@helion.agency");
});
