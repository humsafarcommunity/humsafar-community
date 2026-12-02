export const FIRST_TOUCH_KEY = "hc_first_touch_v1";

const fields = ["landingPage", "referrerHost", "utmSource", "utmMedium", "utmCampaign"];

export function readFirstTouch() {
  if (typeof window === "undefined") return {};
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(FIRST_TOUCH_KEY) || "{}") || {};
    return Object.fromEntries(fields
      .filter((key) => typeof saved[key] === "string")
      .map((key) => [key, saved[key]]));
  } catch {
    return {};
  }
}
