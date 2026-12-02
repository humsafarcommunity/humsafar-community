import { useEffect, useRef, useState } from "react";
import { waLink, track } from "../lib/whatsapp";
import { readFirstTouch } from "../lib/leadAttribution";
import { submitEnquiry } from "../lib/enquiry";

import WhatsAppLogo from "./WhatsAppLogo";

// Popup enquiry form. The photo, heading, button text and dropdown choices come from the CMS
// (Site Settings → Enquiry Popup Form). Every submission goes to /api/lead, which feeds your Google Sheet.
// Open it from anywhere with: window.dispatchEvent(new Event("open-enquiry"))
const DEFAULT_TYPES = ["Group trip", "Bike trip", "Family trip", "Couple / honeymoon", "College / corporate group", "Custom private trip"];
const DEFAULT_PLACES = ["Manali", "Kasol", "Spiti Valley", "Ladakh", "Jibhi / Tirthan", "Uttarakhand", "Rajasthan", "Goa", "International", "Not sure yet"];

export default function EnquiryModal({ site = {} }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | done
  const [error, setError] = useState("");
  const [summary, setSummary] = useState(null);
  const [saved, setSaved] = useState(false);
  const firstField = useRef(null);
  const lastFocus = useRef(null);
  const submitted = useRef(false);

  const enabled = site.popupEnabled !== false;
  const types = site.popupTripTypes?.length ? site.popupTripTypes : DEFAULT_TYPES;
  const places = site.popupDestinations?.length ? site.popupDestinations : DEFAULT_PLACES;
  const title = site.popupTitle || "Plan Your Next Trip";
  const button = site.popupButtonText || "Let's Travel";

  useEffect(() => {
    if (!enabled) return undefined;
    const show = () => {
      lastFocus.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener("open-enquiry", show);

    // Opens by itself once per visit (switch off in Site Settings). On phones it waits until the visitor
    // has scrolled a little, so it never blocks the page on arrival, and it opens as a small bottom sheet.
    let timer;
    let onScroll;
    const auto = site.popupAutoOpen !== false;
    let seen = false;
    try { seen = sessionStorage.getItem("enquiry-seen") === "1"; } catch (e) { /* ignore */ }
    if (auto && !seen) {
      const fire = () => {
        try { sessionStorage.setItem("enquiry-seen", "1"); } catch (e) { /* ignore */ }
        show();
      };
      const delay = Math.max(5, Number(site.popupDelay) || 15) * 1000;
      if (window.matchMedia("(min-width: 900px)").matches) {
        timer = setTimeout(fire, delay);
      } else {
        let waited = false;
        let scrolled = false;
        const tryFire = () => { if (waited && scrolled) { window.removeEventListener("scroll", onScroll); fire(); } };
        timer = setTimeout(() => { waited = true; tryFire(); }, delay);
        onScroll = () => {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          if (max > 0 && window.scrollY / max > 0.3) { scrolled = true; tryFire(); }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
      }
    }
    return () => {
      window.removeEventListener("open-enquiry", show);
      clearTimeout(timer);
      if (onScroll) window.removeEventListener("scroll", onScroll);
    };
  }, [enabled, site.popupAutoOpen, site.popupDelay]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Do not focus on phones: it would pop the keyboard up and hide the form
    const t = setTimeout(() => { if (window.matchMedia("(min-width: 761px)").matches && firstField.current) firstField.current.focus(); }, 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    setOpen(false);
    setError("");
    if (status === "done") {
      submitted.current = false;
      setStatus("idle");
      setSummary(null);
      setSaved(false);
    }
    try { lastFocus.current && lastFocus.current.focus(); } catch (e) { /* ignore */ }
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (submitted.current) return;
    setError("");
    const f = Object.fromEntries(new FormData(e.target).entries());
    const digits = String(f.phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!String(f.name || "").trim()) { setError("Please enter your name."); return; }
    if (!/^[6-9]\d{9}$/.test(digits)) { setError("Please enter a valid 10-digit mobile number."); return; }
    if (!f.tripType) { setError("Please choose the kind of trip you prefer."); return; }
    submitted.current = true;
    setStatus("sending");
    const payload = {
      name: f.name, email: f.email || "", phone: digits, tripType: f.tripType, destination: f.destination || "",
      consent: f.consent === "on", company: f.company || "",
      trip: f.destination ? `${f.destination} (${f.tripType})` : f.tripType,
      page: typeof window !== "undefined" ? window.location.pathname : "popup",
      ...readFirstTouch(),
    };
    const wasStored = await submitEnquiry(payload, { label: "Enquiry popup", source: "enquiry_popup" });
    setSaved(wasStored);
    setSummary(payload);
    setStatus("done");
  }

  if (!enabled || !open) return null;

  const field = { width: "100%", minHeight: 48, padding: "0 16px", borderRadius: 12, border: "1.5px solid #cbd5e1", backgroundColor: "#fff", fontSize: 16, fontFamily: "var(--sans)", color: "#0f172a", boxSizing: "border-box" };
  const label = { display: "block", fontSize: 13, fontWeight: 700, color: "#334155", marginBottom: 6 };

  return (
    <div className="enq-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="enq-modal" role="dialog" aria-modal="true" aria-labelledby="enq-title">
        <span className="enq-handle" aria-hidden="true" />
        <div className="enq-photo">
          {site.popupImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={site.popupImage} alt={site.popupImageAlt || ""} />
          ) : (
            <div className="enq-photo-fallback">
              <p>Group trips to the Himalayas</p>
              <span>Manali · Kasol · Spiti · Ladakh</span>
            </div>
          )}
        </div>

        <div className="enq-body">
          <div className="enq-head">
            <div>
              <h2 id="enq-title">{status === "done" ? (saved ? "Thank you!" : "One more step") : title}</h2>
              {status !== "done" && <p className="enq-sub">Tell us what you are looking for and we will get back to you.</p>}
            </div>
            <button type="button" onClick={close} aria-label="Close enquiry form" className="enq-close">&times;</button>
          </div>

          {status === "done" && summary ? (
            <div style={{ textAlign: "center", padding: "24px 0" }}>
              <p style={{ fontSize: 17, color: "#334155", lineHeight: 1.7, marginBottom: 22 }}>
                {saved
                  ? `We have your details, ${String(summary.name).split(" ")[0]}. Chat on WhatsApp now or wait for our message.`
                  : "Your enquiry could not be saved. Send the prefilled message on WhatsApp so we receive your details."}
              </p>
              <a
                href={waLink(site, `Hi Humsafar! I am ${summary.name}.\nI want to plan a ${summary.tripType} trip${summary.destination ? ` to ${summary.destination}` : ""}.\n📞 ${summary.phone}`, "Enquiry popup")}
                target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { event_label: "Enquiry popup" })}
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 50, padding: "0 30px", borderRadius: 999, background: "#047857", color: "#fff", fontWeight: 800, fontSize: 16, textDecoration: "none" }}
              >
                <WhatsAppLogo size={25} /> Continue on WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="enq-form">
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
              <div>
                <label htmlFor="enq-name" style={label}>Full name *</label>
                <input ref={firstField} id="enq-name" name="name" type="text" autoComplete="name" required maxLength={80} placeholder="Your name" style={field} />
              </div>
              <div className="enq-opt-email">
                <label htmlFor="enq-email" style={label}>Email</label>
                <input id="enq-email" name="email" type="email" autoComplete="email" maxLength={120} placeholder="you@example.com" style={field} />
              </div>
              <div>
                <label htmlFor="enq-phone" style={label}>Mobile / WhatsApp number *</label>
                <div style={{ display: "flex" }}>
                  <span style={{ ...field, width: 72, display: "flex", alignItems: "center", justifyContent: "center", borderRight: "none", borderRadius: "12px 0 0 12px", backgroundColor: "#f1f5f9", fontWeight: 700 }}>+91</span>
                  <input id="enq-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required maxLength={14} placeholder="98765 43210" style={{ ...field, borderRadius: "0 12px 12px 0" }} />
                </div>
              </div>
              <div>
                <label htmlFor="enq-type" style={label}>What kind of trip do you prefer? *</label>
                <select id="enq-type" name="tripType" required defaultValue="" style={field}>
                  <option value="" disabled>Select a category</option>
                  {types.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="enq-place" style={label}>Where do you want to go?</label>
                <select id="enq-place" name="destination" defaultValue="" style={field}>
                  <option value="">Select a location</option>
                  {places.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <label className="enq-consent" style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, color: "#475569", lineHeight: 1.5, cursor: "pointer" }}>
                <input type="checkbox" name="consent" defaultChecked style={{ width: 20, height: 20, marginTop: 2, accentColor: "#047857", flexShrink: 0 }} />
                Keep me updated with offers and trips on WhatsApp and email.
              </label>
              {error && <p role="alert" style={{ color: "#b91c1c", fontSize: 14, fontWeight: 600, margin: 0 }}>{error}</p>}
              <button type="submit" disabled={status === "sending"} style={{ justifySelf: "center", minHeight: 52, padding: "0 40px", borderRadius: 999, border: "none", background: "#064e3b", color: "#fff", fontSize: 16, fontWeight: 800, fontFamily: "var(--sans)", cursor: "pointer", opacity: status === "sending" ? 0.7 : 1 }}>
                {status === "sending" ? "Sending…" : button}
              </button>
            </form>
          )}
        </div>
      </div>

      <style jsx global>{`
        .enq-backdrop { position: fixed; inset: 0; z-index: 3000; background: rgba(15,23,42,0.55); display: flex; align-items: center; justify-content: center; padding: 20px; overflow-y: auto; }
        .enq-modal { position: relative; display: flex; width: 100%; max-width: 860px; max-height: calc(100vh - 40px); background: #fff; border-radius: 24px; overflow: hidden; box-shadow: 0 24px 70px rgba(0,0,0,0.3); }
        .enq-handle { display: none; }
        .enq-photo { flex: 0 0 40%; position: relative; background: #f1f5f9; min-height: 340px; }
        .enq-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; padding: 20px; box-sizing: border-box; }
        .enq-photo-fallback { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 32px; color: #fff; background: linear-gradient(160deg, #064e3b, #047857 60%, #10b981); }
        .enq-photo-fallback p { font-size: 30px; font-weight: 800; line-height: 1.15; margin: 0 0 10px; }
        .enq-photo-fallback span { font-size: 15px; opacity: 0.9; }
        .enq-body { flex: 1 1 60%; padding: 28px 32px 30px; overflow-y: auto; }
        .enq-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 20px; }
        .enq-head h2 { margin: 0; font-size: 26px; line-height: 1.2; color: #0f172a; }
        .enq-sub { margin: 6px 0 0; font-size: 14px; line-height: 1.45; color: #64748b; }
        .enq-form { display: grid; gap: 14px; }
        .enq-form label { margin-bottom: 6px; }
        .enq-modal input[type=text], .enq-modal input[type=email], .enq-modal input[type=tel], .enq-modal select { min-height: 48px !important; border-radius: 12px; border: 1.5px solid #cbd5e1; background-color: #fff; transition: border-color .15s ease, box-shadow .15s ease; }
        .enq-modal input[type=text]:focus, .enq-modal input[type=email]:focus, .enq-modal input[type=tel]:focus, .enq-modal select:focus { border-color: #047857; box-shadow: 0 0 0 3px rgba(4,120,87,0.15); outline: none; }
        .enq-modal select { appearance: none; -webkit-appearance: none; padding-right: 44px !important; background-image: linear-gradient(45deg, transparent 50%, #475569 50%), linear-gradient(135deg, #475569 50%, transparent 50%); background-position: calc(100% - 22px) 50%, calc(100% - 16px) 50%; background-size: 6px 6px, 6px 6px; background-repeat: no-repeat; }
        .enq-close { flex-shrink: 0; width: 40px; height: 40px; border: none; background: #f1f5f9; font-size: 26px; line-height: 1; cursor: pointer; color: #0f172a; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; }
        .enq-close:hover { background: #e2e8f0; }
        .enq-close:focus-visible, .enq-modal button:focus-visible { outline: 3px solid #10b981; outline-offset: 2px; }
        @media (max-width: 760px) {
          .enq-backdrop { align-items: flex-end; padding: 0; background: rgba(15,23,42,0.5); }
          .enq-modal { flex-direction: column; max-width: none; max-height: 92vh; max-height: 92dvh; border-radius: 22px 22px 0 0; }
          .enq-handle { display: block; width: 40px; height: 4px; border-radius: 999px; background: #cbd5e1; margin: 10px auto 0; flex-shrink: 0; }
          .enq-photo { display: none; }
          .enq-body { padding: 10px 18px max(18px, env(safe-area-inset-bottom)); }
          .enq-head { margin-bottom: 14px; }
          .enq-head h2 { font-size: 22px; }
          .enq-sub { font-size: 13px; margin-top: 4px; }
          .enq-form { gap: 12px; }
          .enq-form label { font-size: 13px; margin-bottom: 5px; }
          .enq-modal input[type=text], .enq-modal input[type=email], .enq-modal input[type=tel], .enq-modal select { font-size: 16px; }
          .enq-opt-email { display: none; }
          .enq-consent { font-size: 13px !important; }
          .enq-form button[type=submit] { width: 100%; justify-self: stretch !important; min-height: 50px !important; }
        }
      `}</style>
    </div>
  );
}
