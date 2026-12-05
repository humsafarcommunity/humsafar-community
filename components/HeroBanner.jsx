import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { figure } from "../lib/figure";
import { track, waLink } from "../lib/whatsapp";
import { suggestTours, splitMatch } from "../lib/smartSearch";

import WhatsAppLogo from "./WhatsAppLogo";

// Homepage hero: big headline with a destination word that changes by itself, a pill search bar and a
// row of numbers. The words, tagline and photos are editable in Studio (Site Settings → Hero, and Banners).
const DEFAULT_WORDS = ["Spiti", "Ladakh", "Manali", "Jibhi", "Rajasthan", "Udaipur", "Jaisalmer"];
const LIME = "#bef264";
const SHOW_MS = 3200;

// Destination poster slides: one per hero word that has real trips behind it. Each slide shows that
// destination's own photo and opens its page, so the words, the picture and the link always match.
const LANDING = ["manali", "spiti", "kasol", "jibhi"];
const REGION_KEYS = ["himachal", "uttarakhand", "rajasthan", "international"];
const NAMES = { spiti: "Spiti Valley" };
const norm = (v) => String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

function buildSlides(words, tours = [], banners = []) {
  const seen = new Set();
  return words.map((w) => {
    const key = norm(w);
    if (!key || seen.has(key)) return null;
    seen.add(key);
    const re = new RegExp(`(^| )${key}( |$)`);
    const mine = tours.filter((t) => re.test(norm(`${t.title} ${t.slug} ${t.location}`)) || (REGION_KEYS.includes(key) && t.region === key));
    if (!mine.length) return null;
    const banner = banners.find((b) => b?.url && re.test(norm(`${b.title} ${b.hi} ${b.sub}`)));
    const image = banner?.url || mine.find((t) => t.img)?.img;
    if (!image) return null;
    const prices = mine.map((t) => Number(t.price)).filter((n) => n > 0);
    const href = LANDING.includes(key) ? `/${key}-tour-packages`
      : REGION_KEYS.includes(key) ? `/packages?region=${key}`
      : mine.length === 1 ? `/packages/${mine[0].slug}`
      : `/search?q=${encodeURIComponent(w)}`;
    return { key, name: NAMES[key] || w, image, href, count: mine.length, from: prices.length ? Math.min(...prices) : 0 };
  }).filter(Boolean);
}

function Icon({ name }) {
  const common = { width: 38, height: 38, viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (name === "people") return (<svg {...common}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>);
  if (name === "star") return (<svg {...common}><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" /></svg>);
  if (name === "pin") return (<svg {...common}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>);
  if (name === "bag") return (<svg {...common}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></svg>);
  return (<svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="#fff" /></svg>);
}

export default function HeroBanner({ banners = [], tours = [], site = {}, destinationCount = 0 }) {
  const router = useRouter();
  const words = useMemo(() => (site.heroWords?.length ? site.heroWords : DEFAULT_WORDS), [site.heroWords]);
  const slides = useMemo(() => buildSlides(words, tours, banners), [words, tours, banners]);
  const posterMode = slides.length > 0;
  const bg = posterMode ? slides.map((x) => ({ id: x.key, url: x.image, alt: `${x.name} group tour packages by Humsafar Community` })) : banners;
  // Start on the destination with the most trips (usually Manali) on every device, decided at render time,
  // so the server HTML, the preloaded hero image and the first paint all agree. (It used to start on slide 0
  // and jump to this slide after load on phones, which made the real hero image download late: slow LCP.)
  const startIndex = useMemo(() => {
    let best = 0;
    slides.forEach((x, n) => { if (x.count > slides[best].count) best = n; });
    return best;
  }, [slides]);
  const [i, setI] = useState(startIndex);
  const [seen, setSeen] = useState(() => new Set([startIndex]));
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [term, setTerm] = useState("");
  const [searching, setSearching] = useState(false);
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const blurTimer = useRef(null);
  const suggestions = useMemo(() => suggestTours(tours, term, 6), [tours, term]);
  const listId = "hero-search-list";

  useEffect(() => {
    try { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { /* ignore */ }
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced || isMobile) return undefined;
    const t = setInterval(() => setI((p) => p + 1), posterMode ? 5200 : SHOW_MS);
    return () => clearInterval(t);
  }, [paused, reduced, isMobile, posterMode]);

  // Remember which slides have been shown so each photo is only downloaded once it is needed.
  useEffect(() => {
    if (!bg.length) return;
    const cur = i % bg.length;
    setSeen((prev) => (prev.has(cur) ? prev : new Set(prev).add(cur)));
  }, [i, bg.length]);

  useEffect(() => {
    const stop = () => setSearching(false);
    router.events.on("routeChangeComplete", stop);
    router.events.on("routeChangeError", stop);
    return () => { router.events.off("routeChangeComplete", stop); router.events.off("routeChangeError", stop); };
  }, [router.events]);

  const word = words[i % words.length];
  const slide = bg.length ? i % bg.length : -1;
  const active = posterMode ? slides[slide] : null;
  const tagline = (site.heroTagline || "Pack | Join | Explore | Repeat").split("|").map((s) => s.trim()).filter(Boolean);
  const subline = site.heroSubline || "Group trips with a trip captain. Fly to Delhi and join from Mumbai, Pune, Bangalore, Hyderabad or Ahmedabad";

  const years = /^\d{4}$/.test(String(site.founded || "").trim()) ? new Date().getFullYear() - Number(site.founded) : 0;
  const stats = [
    figure(site.totalTravelers) && { icon: "people", value: figure(site.totalTravelers), label: "Happy Travellers" },
    figure(site.reviewCount) && { icon: "star", value: figure(site.reviewCount), label: "Reviews" },
    figure(site.ratingValue, true) && { icon: "star", value: `${figure(site.ratingValue, true)}★`, label: "Google Rating" },
    destinationCount >= 5 && { icon: "pin", value: `${destinationCount}+`, label: "Destinations" },
    years >= 2 && { icon: "bag", value: `${years}+ Years`, label: "Experience" },
    figure(site.instagramFollowers) && { icon: "ig", value: figure(site.instagramFollowers), label: "Instagram Community" },
  ].filter(Boolean).slice(0, 4);

  function goToTour(t) {
    track("hero_search_suggestion_click", { event_label: t.slug });
    setOpen(false);
    setSearching(true);
    router.push(`/packages/${t.slug}`);
  }

  function onSearch(e) {
    e.preventDefault();
    if (open && hi >= 0 && suggestions[hi]) return goToTour(suggestions[hi].tour);
    if (!term.trim()) return;
    setOpen(false);
    setSearching(true);
    router.push(`/search?q=${encodeURIComponent(term.trim())}`);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setHi((h) => (suggestions.length ? (h + 1) % suggestions.length : -1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => (suggestions.length ? (h <= 0 ? suggestions.length - 1 : h - 1) : -1)); }
    else if (e.key === "Escape") { setOpen(false); setHi(-1); }
  }

  return (
    <section aria-label="Find your next group trip" className="hb">
      <div className="hb-bg" aria-hidden="true">
        {bg.map((b, idx) => (
          <div key={b?.id || idx} className="hb-slide" style={{ opacity: idx === slide ? 1 : 0 }} data-active={idx === slide}>
            {(idx === startIndex || seen.has(idx)) && (
              <Image
                src={b.url || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200"}
                alt={b.alt || b.title || "Humsafar Community group trip"}
                fill
                priority={idx === startIndex}
                fetchPriority={idx === startIndex ? "high" : "auto"}
                loading={idx === startIndex ? "eager" : "lazy"}
                quality={60}
                sizes="100vw"
                style={{ objectFit: "cover" }}
              />
            )}
          </div>
        ))}
        <div className="hb-shade" />
      </div>

      <div className="hb-inner">
        <div className="hb-copy">
          <h1 className="hb-h1">
            <span className="hb-sr">Book your group trip to {words.join(", ")} and more with Humsafar Community</span>
            {active ? (
              <span className="hb-poster" key={`poster-${active.key}`}>
                <span className="hb-kicker">Explore the <span className="hb-magic">magic</span> of</span>
                <Link href={active.href} prefetch={false} className="hb-title" onClick={() => track("hero_destination_click", { event_label: active.key })}>{active.name}</Link>
                <span className="hb-curated">{active.count} group trip{active.count > 1 ? "s" : ""} to choose from</span>
              </span>
            ) : (
              <>
                <span aria-hidden="true" className="hb-line">
                  Book Your
                  {slide >= 0 && banners[slide]?.url && (
                    <span className="hb-pill" key={`pill-${slide}`}>
                      <Image src={banners[slide].url} alt={banners[slide].title || "Humsafar Community trip"} width={220} height={84} quality={55} sizes="220px" style={{ objectFit: "cover", width: "100%", height: "100%" }} />
                    </span>
                  )}
                </span>
                <span aria-hidden="true" className="hb-line">
                  Trip to{" "}
                  <span className="hb-word" key={word}>
                    {word}
                    <svg className="hb-wave" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 8 Q 14 1 26 8 T 50 8 T 74 8 T 98 8 T 122 8 T 146 8 T 170 8 T 198 8" fill="none" stroke={LIME} strokeWidth="3.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
              </>
            )}
          </h1>

          {active && (
            <div className="hb-ctas">
              <Link href={active.href} prefetch={false} className="hb-cta" onClick={() => track("hero_destination_click", { event_label: active.key })}>View {active.name} packages →</Link>
              {active.from > 0 && <span className="hb-from">From ₹{active.from.toLocaleString("en-IN")} / person</span>}
              {slides.length > 1 && (
                <span className="hb-dots" role="group" aria-label="Choose destination">
                  {slides.map((x, n) => (
                    <button key={x.key} type="button" className="hb-dot" aria-label={`Show ${x.name}`} aria-current={n === slide} onClick={() => setI(n)} />
                  ))}
                </span>
              )}
            </div>
          )}

          <a
            className="hb-wa"
            href={waLink(site, active ? `Hi Humsafar! I'm looking at ${active.name} trips. Please help me choose.` : "Hi Humsafar! Please help me choose a trip.", "Homepage hero")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { event_label: "hero" })}
          >
            <WhatsAppLogo size={26} />
            Chat on WhatsApp
          </a>

          <p className="hb-tag">
            {tagline.map((t, n) => (
              <span key={t + n}>
                <span style={{ color: n % 2 === 0 ? LIME : "#fff" }}>{t}</span>
                {n < tagline.length - 1 && <span className="hb-bar"> | </span>}
              </span>
            ))}
          </p>
          <p className="hb-sub">{subline}</p>

          <div className="hb-searchwrap">
            <form onSubmit={onSearch} role="search" aria-label="Search destinations" className="hb-search">
              <label htmlFor="hero-search" className="hb-sr">Search travel destinations</label>
              <input
                id="hero-search"
                type="search"
                value={term}
                onChange={(e) => { setTerm(e.target.value); setOpen(true); setHi(-1); }}
                onFocus={() => { clearTimeout(blurTimer.current); setOpen(true); }}
                onBlur={() => { blurTimer.current = setTimeout(() => setOpen(false), 120); }}
                onKeyDown={onKeyDown}
                placeholder="Type location…"
                autoComplete="off"
                role="combobox"
                aria-expanded={open && suggestions.length > 0}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={hi >= 0 ? `hero-opt-${hi}` : undefined}
              />
              <button type="submit" disabled={searching}>{searching ? "Searching…" : "Search"}</button>
              {open && suggestions.length > 0 && (
                <ul id={listId} role="listbox" className="hb-sug" aria-label={term.trim() ? "Matching trips" : "Popular trips"}>
                  {!term.trim() && <li className="hb-sug-head" role="presentation">Popular trips</li>}
                  {suggestions.map(({ tour: t }, n) => {
                    const [a, m, b] = splitMatch(t.title, term.trim());
                    return (
                      <li key={t._id || t.slug} id={`hero-opt-${n}`} role="option" aria-selected={n === hi}
                        className="hb-sug-item" data-hi={n === hi}
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setHi(n)}
                        onClick={() => goToTour(t)}>
                        {t.img ? <Image src={t.img} alt="" width={44} height={44} sizes="44px" quality={40} className="hb-sug-img" /> : <span className="hb-sug-img" />}
                        <span className="hb-sug-txt">
                          <span className="hb-sug-title">{a}<strong>{m}</strong>{b}</span>
                          <span className="hb-sug-meta">{[t.duration, t.price > 0 && `From ₹${Number(t.price).toLocaleString("en-IN")}`].filter(Boolean).join(" · ")}</span>
                        </span>
                      </li>
                    );
                  })}
                  {term.trim() && (
                    <li className="hb-sug-all" role="option" aria-selected="false" onMouseDown={(e) => e.preventDefault()} onClick={onSearch}>
                      See all results for “{term.trim()}” →
                    </li>
                  )}
                </ul>
              )}
            </form>
            <svg className="hb-arrow" width="150" height="110" viewBox="0 0 150 110" fill="none" aria-hidden="true">
              <path d="M138 10 C 96 2 70 30 92 46 C 108 58 118 30 98 24 C 70 16 40 52 22 92" stroke={LIME} strokeWidth="3" strokeLinecap="round" />
              <path d="M10 70 L 22 94 L 46 84" stroke={LIME} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {stats.length > 0 && (
          <ul className="hb-stats" aria-label="Humsafar Community in numbers">
            {stats.map((s) => (
              <li key={s.label}>
                <Icon name={s.icon} />
                <span>
                  <strong>{s.value}</strong>
                  <em>{s.label}</em>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {!reduced && !isMobile && (
        <button type="button" className="hb-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play hero animation" : "Pause hero animation"}>
          {paused ? "▶" : "❚❚"}
        </button>
      )}

      <style jsx global>{`
        .hb { position: relative; min-height: min(94vh, 840px); display: flex; background: #022c22; border-radius: 0 0 32px 32px; color: #fff; }
        .hb-bg, .hb-slide { position: absolute; inset: 0; }
        .hb-bg { overflow: hidden; border-radius: inherit; }
        .hb-slide { transition: opacity 1.2s ease; }
        .hb-slide[data-active="true"] { animation: hbZoom 9s ease-out forwards; }
        .hb-shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.15) 100%), linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 40%); }
        .hb-inner { position: relative; z-index: 2; width: 100%; max-width: 1240px; margin: 0 auto; padding: 120px 28px 64px; display: flex; flex-direction: column; justify-content: space-between; gap: 48px; box-sizing: border-box; }
        .hb-copy { margin: auto 0; }
        .hb-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
        .hb-h1 { color: #fff; margin: 0 0 22px; font-family: var(--sans); font-weight: 800; font-size: clamp(30px, 8.2vw, 92px); line-height: 1.12; letter-spacing: -0.02em; text-shadow: 0 4px 24px rgba(0,0,0,0.45); }
        .hb-line { display: flex; align-items: center; flex-wrap: wrap; gap: 0.22em; }
        .hb-pill { display: inline-block; width: 2.3em; height: 0.88em; border-radius: 999px; overflow: hidden; border: 3px solid rgba(255,255,255,0.85); box-shadow: 0 8px 24px rgba(0,0,0,0.4); animation: hbFade 0.6s ease both; }
        .hb-word { position: relative; display: inline-block; color: ${LIME}; animation: hbIn 0.65s cubic-bezier(.2,.8,.2,1) both; }
        .hb-wave { position: absolute; left: 0; bottom: -0.16em; width: 100%; height: 0.2em; overflow: visible; }
        .hb-wave path { stroke-dasharray: 260; stroke-dashoffset: 260; animation: hbDraw 0.9s 0.25s ease forwards; }
        .hb-poster { display: flex; flex-direction: column; align-items: flex-start; gap: 0; animation: hbIn 0.65s cubic-bezier(.2,.8,.2,1) both; }
        .hb-kicker { font-family: var(--sans); font-weight: 800; font-size: clamp(20px, 3.4vw, 40px); letter-spacing: -0.01em; line-height: 1.1; }
        .hb-magic { font-family: "Caveat", cursive; font-weight: 700; font-size: 1.25em; color: #fff; }
        .hb-title { font-family: "Anton", "Impact", "Arial Narrow", sans-serif; font-weight: 400; text-transform: uppercase; color: ${LIME}; text-decoration: none; font-size: clamp(54px, 13vw, 168px); line-height: 0.98; letter-spacing: 0.01em; text-shadow: 5px 5px 0 rgba(0,0,0,0.85); margin: 2px 0 6px; }
        .hb-title:hover { filter: brightness(1.08); }
        .hb-curated { font-family: var(--sans); font-weight: 700; font-size: clamp(16px, 2.2vw, 26px); }
        .hb-ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin: 0 0 22px; }
        .hb-cta { display: inline-flex; align-items: center; min-height: 52px; padding: 0 28px; border-radius: 999px; background: ${LIME}; color: #14301f; font-weight: 800; font-size: 16px; text-decoration: none; box-shadow: 0 10px 28px rgba(0,0,0,0.35); }
        .hb-cta:hover { background: #fff; }
        .hb-from { font-weight: 700; font-size: 16px; padding: 10px 16px; border-radius: 999px; background: rgba(0,0,0,0.38); border: 1px solid rgba(255,255,255,0.35); }
        .hb-dots { display: inline-flex; gap: 8px; align-items: center; }
        .hb-dot { width: 12px; height: 12px; padding: 0; border-radius: 999px; border: 0; background: rgba(255,255,255,0.55); cursor: pointer; position: relative; }
        .hb-dot::after { content: ""; position: absolute; inset: -10px; }
        .hb-dot[aria-current="true"] { width: 34px; background: ${LIME}; }
        .hb-title:focus-visible, .hb-cta:focus-visible, .hb-dot:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
        .hb-tag { font-size: clamp(18px, 2.4vw, 26px); font-weight: 600; margin: 0 0 8px; }
        .hb-bar { color: rgba(255,255,255,0.75); }
        .hb-sub { font-size: clamp(15px, 1.7vw, 19px); margin: 0 0 28px; color: rgba(255,255,255,0.92); max-width: 560px; }
        .hb-searchwrap { position: relative; max-width: 520px; }
        .hb-search { display: flex; align-items: center; gap: 8px; background: #fff; border-radius: 999px; padding: 7px 7px 7px 26px; box-shadow: 0 20px 50px rgba(0,0,0,0.35); }
        .hb-search input { flex: 1; min-width: 0; border: none; outline: none; background: transparent; font-size: 17px; font-family: var(--sans); color: #0f172a; padding: 12px 0; }
        .hb-search input::placeholder { color: #64748b; }
        .hb-search button { flex-shrink: 0; border: none; cursor: pointer; background: #047857; color: #fff; font-weight: 800; font-size: 16px; font-family: var(--sans); border-radius: 999px; padding: 0 30px; min-height: 52px; }
        .hb-search button:hover { background: #064e3b; }
        .hb-search { position: relative; }
        .hb-sug { position: absolute; left: 0; right: 0; top: calc(100% + 8px); z-index: 50; margin: 0; padding: 6px; list-style: none; background: #fff; color: #0f172a; border-radius: 22px; box-shadow: 0 24px 60px rgba(0,0,0,0.4); max-height: min(60vh, 420px); overflow-y: auto; text-align: left; }
        .hb-sug-head { padding: 8px 12px 4px; font-size: 12px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #64748b; }
        .hb-sug-item { display: flex; align-items: center; gap: 12px; padding: 8px 10px; border-radius: 16px; cursor: pointer; }
        .hb-sug-item[data-hi="true"] { background: #ecfdf5; }
        .hb-sug-img { flex: 0 0 44px; width: 44px; height: 44px; border-radius: 12px; object-fit: cover; background: #d1fae5; }
        .hb-sug-txt { display: flex; flex-direction: column; min-width: 0; }
        .hb-sug-title { font-size: 15px; font-weight: 500; line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .hb-sug-title strong { font-weight: 800; color: #047857; }
        .hb-sug-meta { font-size: 13px; color: #64748b; margin-top: 1px; }
        .hb-sug-all { padding: 12px 14px; font-size: 14px; font-weight: 800; color: #047857; cursor: pointer; border-top: 1px solid #e2e8f0; margin-top: 4px; border-radius: 0 0 16px 16px; }
        .hb-sug-all:hover { background: #ecfdf5; }
        .hb-search:focus-within { box-shadow: 0 0 0 4px rgba(190,242,100,0.6), 0 20px 50px rgba(0,0,0,0.35); }
        .hb-arrow { position: absolute; left: calc(100% + 12px); top: -18px; transform: rotate(-8deg); opacity: 0.95; }
        .hb-stats { list-style: none; margin: 0; padding: 22px 0 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border-top: 1px solid rgba(255,255,255,0.18); }
        .hb-stats li { display: flex; align-items: center; gap: 16px; padding: 4px 24px; }
        .hb-stats li + li { border-left: 1px solid rgba(255,255,255,0.22); }
        .hb-stats li:first-child { padding-left: 0; }
        .hb-stats strong { display: block; font-size: clamp(22px, 2.6vw, 34px); font-weight: 800; line-height: 1.1; }
        .hb-stats em { display: block; font-style: normal; font-size: 15px; color: rgba(255,255,255,0.88); margin-top: 2px; }
        .hb-wa { display: none; }
        .hb-pause { position: absolute; z-index: 3; right: 18px; top: 92px; width: 36px; height: 36px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.5); background: rgba(0,0,0,0.35); color: #fff; font-size: 11px; cursor: pointer; }
        .hb-pause:focus-visible, .hb-search button:focus-visible { outline: 3px solid ${LIME}; outline-offset: 2px; }
        @keyframes hbIn { from { opacity: 0; transform: translateY(0.4em); filter: blur(8px); } to { opacity: 1; transform: none; filter: none; } }
        @keyframes hbFade { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: none; } }
        @keyframes hbDraw { to { stroke-dashoffset: 0; } }
        @keyframes hbZoom { from { transform: scale(1); } to { transform: scale(1.08); } }
        @media (max-width: 1100px) { .hb-arrow { display: none; } }
        @media (max-width: 760px) {
          /* Static hero on phones: no auto-rotating words, nothing jumping while the visitor reads. */
          .hb-slide[data-active="true"] { animation: none; }
          .hb-word, .hb-pill, .hb-wave path, .hb-poster { animation: none; }
          .hb-wave path { stroke-dashoffset: 0; }
          .hb-slide { transition: none; }
          .hb { min-height: 0; border-radius: 0 0 24px 24px; }
          .hb-h1 { margin-bottom: 12px; }
          /* Clear the fixed logo/menu bar so the headline never sits under it. */
          .hb-inner { padding: 112px 20px 26px; gap: 22px; }
          .hb-copy { margin: 0; }
          .hb-title { font-size: clamp(48px, 15vw, 84px); }
          .hb-ctas { gap: 10px; margin-bottom: 12px; }
          .hb-cta { width: 100%; justify-content: center; min-height: 54px; }
          .hb-from { font-size: 14px; padding: 8px 14px; width: 100%; text-align: center; }
          .hb-dots, .hb-pause { display: none !important; }
          .hb-wa { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 54px; margin: 0 0 16px; border-radius: 999px; background: #1fb855; color: #fff; font-weight: 800; font-size: 16px; text-decoration: none; box-shadow: 0 10px 28px rgba(0,0,0,0.3); }
          .hb-tag { font-size: 16px; margin-bottom: 6px; }
          .hb-sub { font-size: 14px; margin-bottom: 18px; }
          .hb-searchwrap { max-width: none; }
          .hb-search { padding-left: 18px; }
          .hb-search button { padding: 0 20px; }
          /* Trust numbers: one compact row of three, no big icons */
          .hb-stats { grid-template-columns: repeat(3, 1fr); gap: 0; padding-top: 14px; }
          .hb-stats li { padding: 0 6px; gap: 0; }
          .hb-stats li:first-child { padding-left: 0; }
          .hb-stats li + li { border-left: 1px solid rgba(255,255,255,0.22); }
          .hb-stats li:nth-child(n+4) { display: none; }
          .hb-stats li svg { display: none; }
          .hb-stats strong { font-size: 20px; }
          .hb-stats em { font-size: 12px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hb-slide[data-active="true"], .hb-word, .hb-pill, .hb-wave path, .hb-poster { animation: none; }
          .hb-wave path { stroke-dashoffset: 0; }
          .hb-slide { transition: none; }
        }
      `}</style>
    </section>
  );
}
