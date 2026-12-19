import test from "node:test";
import assert from "node:assert/strict";
import { checkTrip } from "../app/checks.ts";

const affected = (day) =>
  checkTrip(day)
    .filter((item) => item.review)
    .map((item) => item.name);

test("the original trip needs no date changes", () => {
  assert.deepEqual(affected(12), []);
});
test("an earlier arrival flags the extra night, insurance gap and visa itinerary", () => {
  assert.deepEqual(affected(11), ["Hotel reservation", "Travel insurance", "Japan visa itinerary"]);
  assert.match(checkTrip(11)[2].detail, /Jan 11/);
});
test("a later arrival stays inside the policy, but changes the hotel and visa itinerary", () => {
  assert.deepEqual(affected(13), ["Hotel reservation", "Japan visa itinerary"]);
  assert.match(checkTrip(13)[2].detail, /Jan 13/);
  assert.deepEqual(affected(12), []);
});
