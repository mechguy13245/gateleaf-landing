import test from "node:test";
import assert from "node:assert/strict";
import { formatInr, pilotFeatures, plannedPrice, plannedTripPrice, visaFeeContext } from "../app/pricing.ts";

test("the planned price is ₹799 per trip for up to four travellers", () => {
  assert.deepEqual(plannedTripPrice, { amountInr: 799, travellers: 4 });
  assert.equal(formatInr(plannedTripPrice.amountInr), "₹799");
  assert.equal(plannedPrice, "₹799 per trip for up to 4 travellers");
});

test("rupee amounts use Indian digit grouping", () => {
  assert.equal(formatInr(1300), "₹1,300");
  assert.equal(formatInr(250000), "₹2,50,000");
});

test("visa fees are shown as separate context, paid at VFS", () => {
  assert.equal(visaFeeContext, "Visa fees are separate: about ₹1,300 per person, paid at VFS.");
});

test("no business-software tiers or US dollars remain", () => {
  const copy = JSON.stringify({ plannedPrice, visaFeeContext, pilotFeatures });
  assert.doesNotMatch(copy, /\$|USD|\/ ?month|Starter|Business|Enterprise/);
  assert.ok(pilotFeatures.includes("Prepare your Japan visa itinerary (Schedule of Stay)"));
});
