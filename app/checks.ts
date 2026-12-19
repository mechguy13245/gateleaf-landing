// Fictional dates for the January 2027 preview. These are consistency checks,
// not destination-specific rules or a determination of eligibility to travel.
export const arrivals = [11, 12, 13] as const;
export type Arrival = (typeof arrivals)[number];

export function checkTrip(day: Arrival) {
  return [
    {
      name: "Hotel reservation",
      review: day !== 12,
      detail:
        day < 12
          ? "Check-in is Jan 12. Add a night for Jan 11."
          : day > 12
            ? "Check-in is Jan 12. Tell the hotel you’ll arrive a day later."
            : "Check-in matches your arrival on Jan 12.",
    },
    {
      name: "Travel insurance",
      review: day < 12,
      detail:
        day < 12
          ? "Your policy starts Jan 12. Check cover for Jan 11."
          : "Your arrival falls within the Jan 12–20 policy dates.",
    },
    {
      name: "Japan visa itinerary",
      review: day !== 12,
      detail:
        day !== 12
          ? "Change the arrival date from Jan 12 to Jan " + day + "."
          : "Your itinerary lists Jan 12 as your arrival date.",
    },
  ];
}
