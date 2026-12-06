export const MANALI_COUPLE_SLUG = "manali-honeymoon-package";
export const MANALI_COUPLE_PATH = `/packages/${MANALI_COUPLE_SLUG}`;
export const MANALI_COUPLE_TOTAL = 34800;
export const MANALI_COUPLE_TRAVELLERS = 2;
export const MANALI_COUPLE_PRICE = `₹${MANALI_COUPLE_TOTAL.toLocaleString("en-IN")}`;

export const MANALI_COUPLE_QUOTE = `Hi Humsafar! I’d like a quote for the 7-day Manali honeymoon package for two travellers (listed at ${MANALI_COUPLE_PRICE} total).\nTravel dates: __\nHotel preference: __\nPlease confirm availability, pickup in Manali, meals, local transport and the final total.`;

function clarifyManaliStart(text) {
  return text.replace(/this (?:package draft|draft) starts and (?:ends|finishes) in Manali/gi, "This itinerary starts and ends in Manali");
}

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
      .map(clarifyManaliStart),
    itinerary: (tour.itinerary || []).map((day) => (
      typeof day?.desc === "string" ? { ...day, desc: clarifyManaliStart(day.desc) } : day
    )),
  };
}
