import { MANALI_COUPLE_PRICE, MANALI_COUPLE_SLUG } from "./manaliCouple";

const BRAND = "Humsafar Community";

function clean(value, keepPipes = false) {
  return String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(keepPipes ? /[#*_\x60>]+/g : /[#*_\x60>|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(value, maxLength) {
  const text = clean(value);
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(" ");
  return `${(lastSpace > Math.floor(maxLength * 0.65) ? slice.slice(0, lastSpace) : slice).trim()}…`;
}

/**
 * Return page-specific metadata for a tour.
 * Outside the fixed-price couple offer, CMS values take precedence over fallbacks.
 */
export function getTourSeoMeta(tour = {}) {
  if (tour.slug === MANALI_COUPLE_SLUG) {
    return {
      title: "7-Day Manali Honeymoon Package for Two | Humsafar",
      description: `See the 7-day Manali honeymoon itinerary, listed at ${MANALI_COUPLE_PRICE} for two. Starts and ends in Manali. Check dates and request a quote on WhatsApp.`,
    };
  }
  const name = clean(tour.title) || "Tour Package";
  const suppliedTitle = clean(tour.seoTitle, true);
  const title = suppliedTitle || truncate(`${name} | ${BRAND}`, 60);

  const suppliedDescription = clean(tour.seoDesc);
  const place = clean(tour.location);
  const duration = clean(tour.duration);
  const descriptionParts = [
    `Explore ${name}${place ? ` in ${place}` : ""} with ${BRAND}.`,
    duration ? `View the ${duration} itinerary,` : "View the itinerary,",
    "trip highlights, inclusions and booking details.",
    "Enquire on WhatsApp.",
  ];
  const description = suppliedDescription || truncate(descriptionParts.join(" "), 160);

  return { title, description };
}
