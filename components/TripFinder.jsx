import { useRef } from "react";
import Link from "next/link";

const PLACES = [
  ["shimla", "Shimla", "Himachal"],
  ["manali", "Manali", "Himachal"],
  ["kasol", "Kasol", "Himachal"],
  ["spiti", "Spiti", "Himachal"],
  ["jibhi", "Jibhi", "Himachal"],
  ["mcleodganj", "McLeodganj", "Himachal"],
  ["bir", "Bir Barot", "Himachal"],
  ["yulla", "Yulla Kanda", "Himachal"],
  ["nainital", "Nainital", "Uttarakhand"],
  ["mussoorie", "Mussoorie", "Uttarakhand"],
  ["kanatal", "Kanatal", "Uttarakhand"],
  ["chopta", "Chopta", "Uttarakhand"],
  ["kuari", "Kuari Pass", "Uttarakhand"],
  ["udaipur", "Udaipur", "Rajasthan"],
  ["jaisalmer", "Jaisalmer", "Rajasthan"],
  ["chambal", "Chambal Valley", "Central India"],
  ["gwalior", "Gwalior", "Central India"],
  ["goa", "Goa", "Beaches"],
  ["meghalaya", "Meghalaya", "North East"],
  ["nepal", "Nepal", "Abroad"],
  ["thailand", "Thailand", "Abroad"],
  ["vietnam", "Vietnam", "Abroad"],
];

// Matches the place name against the package title, location and URL.
export function matchesPlace(tour, id) {
  if (id === "all") return true;
  const slug = typeof tour.slug === "string" ? tour.slug : tour.slug?.current;
  // A "from Gorakhpur / from Gwalior" pickup city is not a destination.
  const text = `${tour.title || ""} ${tour.location || ""} ${slug || ""}`.toLowerCase().replace(/\bfrom[ -]\w+/g, "");
  return new RegExp(`\\b${id}\\b`).test(text);
}

// Only offer destinations that have at least one package.
export function availablePlaces(tours) {
  const list = (tours || []).filter(Boolean);
  return [
    { id: "all", label: "All destinations" },
    ...PLACES.filter(([id]) => list.some((t) => matchesPlace(t, id))).map(([id, label, region]) => ({ id, label, region })),
  ];
}

export default function TripFinder({ places, types, place, type, onPlace, onType, onClear, count }) {
  const destinationRef = useRef(null);
  const hasFilters = place !== "all" || type !== "all";

  function showResults() {
    const heading = document.getElementById("tour-package-results");
    if (!heading) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }

  function clearFilters() {
    onClear();
    destinationRef.current?.focus();
  }

  const resultLabel = count === 0
    ? "No matching packages. Try another destination or trip type."
    : `${count} matching package${count === 1 ? "" : "s"}`;

  return (
    <div className="tf-wrap">
      <section className="tf-card" aria-labelledby="tf-title">
        <div className="tf-head">
          <h2 id="tf-title">Find your next safar</h2>
        </div>
        <div className="tf-body">
          <div className="tf-fields">
            <label className="tf-field">
              <span>Destination</span>
              <select ref={destinationRef} value={place} onChange={(event) => onPlace(event.target.value)}>
                {places.map(({ id, label, region }) => (
                  <option key={id} value={id}>{id === "all" ? label : `${label} · ${region}`}</option>
                ))}
              </select>
            </label>
            <label className="tf-field">
              <span>Trip type</span>
              <select value={type} onChange={(event) => onType(event.target.value)}>
                {types.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
          </div>
          <div className="tf-status" role="status">
            {hasFilters ? resultLabel : ""}
          </div>
          <div className="tf-actions">
            {hasFilters ? (
              <>
                <button type="button" className="tf-go" onClick={showResults} disabled={count === 0}>
                  Show matching packages
                </button>
                <button type="button" className="tf-clear" onClick={clearFilters}>
                  Clear filters
                </button>
              </>
            ) : (
              <Link className="tf-go" href="/packages">Browse all packages</Link>
            )}
          </div>
        </div>
      </section>
      <style jsx>{`
        .tf-wrap { width: 100%; padding: 0 14px; box-sizing: border-box; }
        .tf-card { position: relative; z-index: 20; max-width: 760px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 28px; overflow: hidden; box-shadow: 0 14px 34px rgba(16,22,38,.12); font-family: "Plus Jakarta Sans", sans-serif; }
        .tf-head { background: #064e3b; color: #fff; padding: 20px; }
        .tf-head h2 { margin: 0; font-size: 22px; font-weight: 800; color: #fff; }
        .tf-body { padding: 18px 16px; }
        .tf-fields { display: grid; gap: 14px; }
        .tf-field { display: grid; gap: 6px; min-width: 0; color: #101626; font-size: 0.9375rem; font-weight: 800; }
        .tf-field select {
          width: 100%;
          min-height: 48px;
          padding: 0 36px 0 12px;
          appearance: none;
          border: 1px solid #8c99a4;
          border-radius: 12px;
          background:
            linear-gradient(45deg, transparent 50%, #064e3b 50%) right 19px center / 6px 6px no-repeat,
            linear-gradient(135deg, #064e3b 50%, transparent 50%) right 13px center / 6px 6px no-repeat,
            #fff;
          color: #101626;
          font: inherit;
          font-size: 1rem;
          font-weight: 600;
        }
        .tf-status { color: #37445a; font-size: 0.9375rem; }
        .tf-status:not(:empty) { margin-top: 12px; }
        .tf-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin-top: 16px; }
        .tf-go, .tf-clear { min-height: 48px; padding: 10px 16px; font: inherit; font-weight: 800; cursor: pointer; }
        .tf-go { display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 12px; background: #ffa62b; color: #101626; text-decoration: none; }
        .tf-go:disabled { background: #e2e8f0; color: #475569; cursor: default; }
        .tf-clear { border: 0; background: transparent; color: #064e3b; text-decoration: underline; text-underline-offset: 3px; }
        .tf-field select:focus-visible, .tf-go:focus-visible, .tf-clear:focus-visible { outline: 3px solid #064e3b; outline-offset: 2px; }
        @media (forced-colors: active) { .tf-field select { appearance: auto; background: Field; } }
        @media (min-width: 600px) { .tf-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      `}</style>
    </div>
  );
}
