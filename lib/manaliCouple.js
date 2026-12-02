export const MANALI_COUPLE_SLUG = "manali-honeymoon-package";
export const MANALI_COUPLE_PATH = `/packages/${MANALI_COUPLE_SLUG}`;
export const MANALI_COUPLE_TOTAL = 34800;
export const MANALI_COUPLE_TRAVELLERS = 2;
export const MANALI_COUPLE_PRICE = `₹${MANALI_COUPLE_TOTAL.toLocaleString("en-IN")}`;

export const MANALI_COUPLE_QUOTE = `Hi Humsafar! I’d like a quote for the 7-day Manali honeymoon package for two travellers at ${MANALI_COUPLE_PRICE} total. Please confirm availability for my dates, pickup in Manali, room, transport, meals and inclusions.`;

export function prepareManaliCoupleTour(tour) {
  if (tour?.slug !== MANALI_COUPLE_SLUG) return tour;

  return {
    ...tour,
    inclusions: (tour.inclusions || []).map((item) =>
      /\b(?:sangla|rakchham|tabo|kaza|chandratal|chandra taal)\b/i.test(item)
        ? "This itinerary is based in Manali for six nights. Confirm the hotel and room category in your written quote."
        : item
    ),
    exclusions: (tour.exclusions || [])
      .filter((item) => typeof item === "string")
      .map((item) => item.replace(/this draft starts and finishes in Manali/gi, "this itinerary starts and finishes in Manali")),
  };
}
