import test from "node:test";
import assert from "node:assert/strict";
import { discovery } from "../app/discovery.ts";
import {
  checkoutNote,
  formatUsd,
  lowestPrice,
  planFeatures,
  planPrices,
  plans,
  visaFeeContext,
} from "../app/pricing.ts";

test("the plans are Starter $99, Business $499 and Enterprise $999 a month, like VidLash", () => {
  assert.deepEqual(
    plans.map(({ name, priceUsd, featured }) => [name, priceUsd, featured]),
    [
      ["Starter", 99, false],
      ["Business", 499, true],
      ["Enterprise", 999, false],
    ],
  );
  assert.equal(planPrices, "Starter $99, Business $499 and Enterprise $999 a month");
  assert.equal(lowestPrice, "$99");
});

test("dollar amounts use US digit grouping", () => {
  assert.equal(formatUsd(999), "$999");
  assert.equal(formatUsd(99999), "$99,999");
});

test("checkout and visa fees are stated plainly, in dollars", () => {
  assert.equal(checkoutNote, "Review your plan and confirm availability in the app. Prices are in US dollars. Paid subscriptions renew monthly and can be cancelled from billing.");
  assert.equal(visaFeeContext, "Visa fees are separate: about $14 per person, paid at VFS.");
});

test("no rupee prices or per-trip pricing remain", () => {
  const copy = JSON.stringify({ plans, planPrices, checkoutNote, visaFeeContext, planFeatures, lowestPrice });
  assert.doesNotMatch(copy, /₹|INR|rupee|lakh|per trip/i);
  assert.ok(planFeatures.includes("Prepare your Japan visa itinerary (Schedule of Stay)"));
});

test("the search description quotes the lowest plan price", () => {
  const { description } = discovery().metadata;
  assert.match(description, new RegExp(`Monthly plans from \\${lowestPrice}, in US dollars\\.`));
  assert.doesNotMatch(description, /Free during the pilot|₹/);
});
