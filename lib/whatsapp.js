import { destinationForEnquiry, destinationForPath } from "./destinationGrowth";
import { readFirstTouch } from "./leadAttribution";

// Builds WhatsApp links. Every message names the page it came from, so you can see which page brought the lead.
export function waNumber(site) {
  return String((site && site.whatsapp) || "916268496389").replace(/\D/g, "");
}

export function waLink(site, text, source) {
  const msg = source ? `${text}\n\n📍 From: ${source}` : text;
  return `https://wa.me/${waNumber(site)}?text=${encodeURIComponent(msg)}`;
}

export function telLink(site) {
  return `tel:+${waNumber(site)}`;
}

export function track(event, params) {
  try {
    if (typeof window === "undefined" || !window.gtag) return;
    const fields = params || {};
    if (["whatsapp_click", "generate_lead", "lead_save_failed"].includes(event)) {
      const destination = destinationForEnquiry(window.location) || destinationForPath(readFirstTouch().landingPage);
      if (destination) {
        window.gtag("event", event, { ...fields, destination_group: destination });
        return;
      }
    }
    window.gtag("event", event, fields);
  } catch (e) {
    /* analytics must never break the page */
  }
}

