// Homepage "Where to? / Trip type" picker. Mobile first: every option is visible, no sideways scrolling.
const PLACES = [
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

// Only places that have at least one package, so no choice leads to an empty list.
export function availablePlaces(tours) {
  const list = (tours || []).filter(Boolean);
  return [
    { id: "all", label: "All Destinations", region: "Every trip" },
    ...PLACES.filter(([id]) => list.some((t) => matchesPlace(t, id))).map(([id, label, region]) => ({ id, label, region })),
  ];
}

export default function TripFinder({ places, types, place, type, onPlace, onType, count }) {
  const show = () => {
    const el = document.getElementById("tour-packages");
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="tf-wrap">
      <section className="tf-card" aria-labelledby="tf-title">
        <div className="tf-head">
          <h2 id="tf-title">Find your next safar</h2>
          <p>Pick a place and a trip type</p>
        </div>
        <div className="tf-body">
          <div role="group" aria-label="Destination">
            <span className="tf-label">1. Where to?</span>
            <div className="tf-grid">
              {places.map((p) => (
                <button key={p.id} type="button" className={`tf-opt${p.id === "all" ? " wide" : ""}`} aria-pressed={place === p.id} onClick={() => onPlace(p.id)}>
                  <strong>{p.label}</strong>
                  <small>{p.region}</small>
                </button>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Trip type">
            <span className="tf-label">2. Trip type</span>
            <div className="tf-grid">
              {types.map((t) => (
                <button key={t.id} type="button" className="tf-opt" aria-pressed={type === t.id} onClick={() => onType(t.id)}>
                  <strong>{t.label}</strong>
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="tf-go" onClick={show}>
            {place === "all" && type === "all" ? "Show packages" : `Show ${count} package${count === 1 ? "" : "s"}`}
          </button>
        </div>
      </section>
      <style jsx>{`
        .tf-wrap { width: 100%; padding: 0 14px; box-sizing: border-box; }
        .tf-card { position: relative; z-index: 20; max-width: 760px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 28px; overflow: hidden; box-shadow: 0 14px 34px rgba(16,22,38,.12); font-family: "Plus Jakarta Sans", sans-serif; }
        .tf-head { background: #064e3b; color: #fff; padding: 20px; }
        .tf-head h2 { margin: 0; font-size: 22px; font-weight: 800; color: #fff; }
        .tf-head p { margin: 4px 0 0; font-size: 13px; color: #d7e8e1; }
        .tf-body { display: flex; flex-direction: column; gap: 18px; padding: 18px 16px; }
        .tf-label { display: block; margin-bottom: 10px; font-size: 15px; font-weight: 800; color: #101626; }
        .tf-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
        .tf-opt { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 60px; padding: 8px 4px; border: 2px solid #e2e8ee; border-radius: 16px; background: #fff; color: #37445a; font-family: inherit; cursor: pointer; }
        .tf-opt strong { font-size: 13px; line-height: 1.25; }
        .tf-opt small { font-size: 11px; font-weight: 600; color: #556070; }
        .tf-opt[aria-pressed="true"] { border-color: #064e3b; background: #e7f4ee; color: #064e3b; }
        .tf-opt.wide { grid-column: 1 / -1; }
        .tf-go { min-height: 54px; border: 0; border-radius: 16px; background: #ffa62b; color: #101626; font-family: inherit; font-size: 16px; font-weight: 800; cursor: pointer; }
        .tf-opt:focus-visible, .tf-go:focus-visible { outline: 3px solid #064e3b; outline-offset: 2px; }
        @media (min-width: 700px) { .tf-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
      `}</style>
    </div>
  );
}
