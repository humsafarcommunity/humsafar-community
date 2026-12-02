import { track } from "./whatsapp";

export async function submitEnquiry(payload, { label, source }) {
  let stored = false;
  try {
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    stored = response.ok && result?.ok === true && result.stored === true;
  } catch {
    // The WhatsApp step remains available if saving fails.
  }
  if (stored) {
    track("generate_lead", { event_label: label, lead_source: source, value: 1 });
  } else {
    track("lead_save_failed", { event_label: label, lead_source: source });
  }
  return stored;
}
