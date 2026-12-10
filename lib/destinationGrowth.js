export const MANALI_HUB = "/manali-tour-packages";
export const SPITI_HUB = "/spiti-tour-packages";
export const LADAKH_HUB = "/ladakh-tour-packages";
export const LADAKH_ENQUIRY = `${LADAKH_HUB}#enquire`;
export const ZANSKAR_ENQUIRY = `${LADAKH_HUB}?destination=zanskar#enquire`;

export const SISSU_DISTANCE = "manali-to-sissu-day-trip-guide";
export const SISSU_ITINERARY = "atal-tunnel-and-sissu-day-trip-from-manali-complete-guide";
export const SOLANG_GUIDE = "solang-valley-guide-2026-activities-ropeway-price-and-best-time";
export const SPITI_GUIDE = "spiti-valley-travel-guide-2026";
export const LADAKH_SEASONS = "best-time-to-visit-ladakh";
export const ZANSKAR_GUIDE = "zanskar-valley-travel-guide";

export const SISSU_TOUR = "explore-manali-and-beyond-solang-valley-atal-tunnel-sissu-kullu-and-kasol";
export const MANALI_DELHI_TOUR = "best-manali-tour-packages-from-delhi-6-days-5-nights";
export const CHANDIGARH_HIMACHAL_TOUR = "shimla-kasol-manali-tour-package-from-chandigarh";
export const SPITI_TOUR = "spiti-full-circuit";

export const blogHref = (slug) => `/blog/${slug}`;
export const tourHref = (slug) => `/packages/${slug}`;

// Apply the same route groups in GA4 reports. Check more specific place names first.
const destinationRoutes = [
  ["zanskar", /^(?:\/blog\/|\/packages\/)[^/]*zanskar[^/]*\/?$/i],
  ["ladakh", /^(?:\/ladakh-tour-packages\/?|(?:\/blog\/|\/packages\/)[^/]*(?:ladakh|pangong|nubra|nyoma)[^/]*\/?)$/i],
  ["spiti", /^(?:\/spiti-tour-packages(?:\/[^/]+)?\/?|(?:\/blog\/|\/packages\/)[^/]*spiti[^/]*\/?)$/i],
  ["manali_sissu", /^(?:\/manali-tour-packages(?:\/[^/]+)?\/?|(?:\/blog\/|\/packages\/)[^/]*(?:manali|sissu|solang|atal-tunnel)[^/]*\/?)$/i],
];

export function destinationForPath(path) {
  return destinationRoutes.find(([, route]) => route.test(path))?.[0];
}

export function destinationForEnquiry({ pathname, search }) {
  if (pathname === LADAKH_HUB && new URLSearchParams(search).get("destination") === "zanskar") return "zanskar";
  return destinationForPath(pathname);
}
