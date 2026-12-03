// pages/index.jsx — Homepage with complete 5-layer optimization
import { useState, useEffect } from "react";
import Link from "next/link";
import { figure } from "../lib/figure";
import SEOHead from "../components/SEOHead";
import HeroBanner from "../components/HeroBanner";
import DestinationCards from "../components/DestinationCards";
import TourCard from "../components/TourCard";
import Navbar from "../components/Navbar";
import BlogCard from "../components/BlogCard";
import FAQAccordion from "../components/FAQAccordion";
import DeferredVideoCarousel from "../components/DeferredVideoCarousel";
import ReviewsSection from "../components/ReviewsSection";
import Footer from "../components/Footer";
import MobileCtaBar from "../components/MobileCtaBar";
import { waLink, track } from "../lib/whatsapp";
import WhatsAppLogo from "../components/WhatsAppLogo";
import {
  SITE,
  REVIEWS,
  getFreshData,
  generateOrganizationSchema,
  generateWebsiteSchema,
  generateFAQSchema,
} from "../data";

// ──────────────────────────────────────────────────────────────────
// HOMEPAGE COMPONENT
// ──────────────────────────────────────────────────────────────────

export default function HomePage({ tours = [], blogs = [], banners = [], destinations = [], videos = [], reviews = [], site: freshSite, seo: seoData }) {
  const dynamicSite = freshSite?.whatsapp ? freshSite : (SITE || { name: "Humsafar Community", whatsapp: "916268496389" });
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [isScrolled, setIsScrolled] = useState(false);

  // SXO: Scroll detection for sticky nav
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filtered = (tours || []).filter(
    (t) =>
      t &&
      (selectedRegion === "all" || t.region === selectedRegion) &&
      (selectedType === "all" || t.type === selectedType)
  );
  
  const bestsellers = (tours || []).some(t => t?.bestseller) 
    ? (tours || []).filter((t) => t?.bestseller).slice(0, 4)
    : (tours || []).slice(0, 4);

  const internationalTours = (tours || []).filter((t) => t?.region === "international").slice(0, 4);

  const isDefault = selectedRegion === "all" && selectedType === "all";

  // AEO: Homepage FAQs for "People Also Ask"
  const homepageFAQs = dynamicSite.faqs?.length > 0 ? dynamicSite.faqs : [
    {
      q: "Which is the best travel company for Manali tour packages?",
      a: "Humsafar Community runs weekly group Manali tours with a trip captain, with departures from Delhi. Each package page shows its own price, inclusions and dates, so you can compare before you book.",
    },
    {
      q: "What tour packages does Humsafar Community offer?",
      a: "Humsafar Community offers group tours to Himachal Pradesh (Manali, Kasol, Spiti), Uttarakhand (Kedarnath, Rishikesh), Rajasthan (Jaisalmer, Jodhpur), Kerala backwaters, and international tours. Custom private trips and corporate retreats are also available.",
    },
    {
      q: "How can I book a tour with Humsafar Community?",
      a: "Book via WhatsApp at +91 62684 96389 — no advance payment required to enquire. Select your tour on humsafarcommunity.com, choose your departure date, and click 'Book on WhatsApp'. Our team responds within 2 hours.",
    },
    {
      q: "What is the cheapest tour package from Delhi?",
      a: "Our shorter trips such as Rishikesh and Kasol weekends cost the least, and the Manali group tour is one of our lowest-priced longer trips. Each package page lists its price and what is included.",
    },
  ];

  // Schema.org structured data for homepage (GEO + AIO)
  const schemas = [
    generateOrganizationSchema(dynamicSite),
    generateWebsiteSchema(dynamicSite),
    generateFAQSchema(homepageFAQs, dynamicSite),
    // ItemList schema for tours (helps AI systems understand your offerings)
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Tour Packages by Humsafar Community",
      description:
        "Curated travel packages by Humsafar Community for India and international destinations",
      numberOfItems: tours.length,
      itemListElement: tours.map((tour, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: tour.title,
        url: `${dynamicSite.url}/packages/${tour.slug}`,
        description: tour.seoDesc,
      })),
    },
  ];

  // Destination cards: from the CMS "Destination Cards", or built from your tours when none are added
  const REGION_NAMES = { himachal: "Himachal", uttarakhand: "Uttarakhand", rajasthan: "Rajasthan", international: "International", other: "Rest of India" };
  const destinationCards = (destinations.length
    ? destinations.map((d) => ({
        key: d._id,
        name: d.name,
        group: d.group || "domestic",
        image: d.image,
        alt: d.alt,
        textColor: d.textColor,
        href: d.link || (d.region ? `/packages?region=${d.region}` : "/packages"),
      }))
    : Object.keys(REGION_NAMES)
        .map((r) => {
          const t = (tours || []).find((x) => x?.region === r && x?.img);
          return t && { key: r, name: REGION_NAMES[r], group: r === "international" ? "international" : "domestic", image: t.img, textColor: "light", href: `/packages?region=${r}` };
        })
        .filter(Boolean)
  ).filter((d) => d.image);

  const destinationCount = Math.max(
    destinationCards.length,
    new Set((tours || []).map((t) => String(t?.location || "").split(",")[0].trim().toLowerCase()).filter(Boolean)).size
  );

  const regions = [
    { id: "all", label: "All Destinations" },
    { id: "himachal", label: "Himachal Pradesh" },
    { id: "uttarakhand", label: "Uttarakhand" },
    { id: "rajasthan", label: "Rajasthan" },
    { id: "international", label: "International" },
    { id: "other", label: "Rest of India" },
  ];

  const types = [
    { id: "all", label: "All Types" },
    { id: "group", label: "Group Tours" },
    { id: "corporate", label: "Corporate" },
    { id: "custom", label: "Custom" },
    { id: "educational", label: "Educational" },
  ];

  return (
    <>
      {/* ── SEO HEAD ─────────────────────────────────────────────── */}
      <SEOHead
        title="Humsafar Community | Manali, Spiti & Kasol Tours"
        description="Humsafar Community offers group and custom trips to Manali, Spiti, Kasol and Jibhi. Compare itineraries, prices and Delhi pickup options before enquiring."
        keywords="Humsafar Community, group tours from Mumbai, Manali tour package from Pune, Spiti Valley group tour, Kasol group trip, Himachal backpacking trip, group tours from Bangalore"
        url="/"
        schemas={schemas}
        breadcrumbs={[{ name: "Home", path: "/" }]}
        site={dynamicSite}
        seo={seoData}
      />

      <Navbar site={dynamicSite} />

      {/* ── HERO SECTION ─────────────────────────────────────────── */}
      <HeroBanner banners={banners} tours={tours} site={dynamicSite} destinationCount={destinationCount} />

      {/* Clear commercial Manali route from the highest-traffic homepage. */}
      <section aria-labelledby="humsafar-manali-trips" style={{ padding: "30px 20px 12px", background: "#f0fdf4" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ flex: "1 1 320px" }}>
            <h2 id="humsafar-manali-trips" style={{ margin: "0 0 8px", fontSize: "clamp(22px, 3vw, 30px)", color: "#064e3b" }}>Manali trips with Humsafar Community</h2>
            <p style={{ margin: 0, color: "#334155", fontSize: 16, lineHeight: 1.65 }}>
              Humsafar Community offers Manali group tours from Delhi and custom Himalayan itineraries. Compare pickup points, stays, trip lengths and prices. Planning a drive through the Atal Tunnel? Start with our <Link href="/blog/manali-to-sissu-day-trip-guide">Manali to Sissu distance guide</Link>.
            </p>
          </div>
          <Link href="/manali-tour-packages" onClick={() => track("manali_package_hub_click", { event_label: "homepage_featured" })} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: "10px 24px", borderRadius: 999, background: "#064e3b", color: "#fff", fontWeight: 800, textDecoration: "none", textAlign: "center" }}>
            Compare Manali tour packages
          </Link>
        </div>
      </section>

      {/* ── FILTER BAR ───────────────────────────────────────────── */}
      <div style={{ width: "100%", padding: "0 24px", boxSizing: "border-box" }}>
        <div
          className="filter-strip-card"
          style={{
            background: "#fff",
            borderRadius: 20,
            margin: "-32px auto 0",
            maxWidth: 1156, // 1100 content + 28*2 padding
            width: "100%",
            padding: "24px 28px",
            boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
            border: "1px solid #e2e8f0",
            position: "relative",
            zIndex: 20,
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "24px 60px" }}>
            <div>
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  color: "#64748b",
                  textTransform: "uppercase",
                  letterSpacing: 2,
                  marginBottom: 11,
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                }}
              >
                Destination
              </p>
              <div className="filter-scroll-container">
                <div style={{ display: "flex", gap: 8 }} className="filter-inner">
                  {regions.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRegion(r.id)}
                      aria-pressed={selectedRegion === r.id}
                      style={{
                        padding: "8px 16px",
                        borderRadius: 12,
                        border: `1.5px solid ${selectedRegion === r.id ? "#064e3b" : "#e2e8f0"}`,
                        background:
                          selectedRegion === r.id ? "#064e3b" : "#f8fafc",
                        color:
                          selectedRegion === r.id ? "#fff" : "#475569",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 700,
                        transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        whiteSpace: "nowrap",
                        boxShadow: selectedRegion === r.id ? "0 4px 14px rgba(6, 78, 59, 0.2)" : "none",
                      }}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  color: "#64748b",
                  textTransform: "uppercase",
                  letterSpacing: 2,
                  marginBottom: 11,
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                }}
              >
                Experience
              </p>
              <div className="filter-scroll-container">
                <div style={{ display: "flex", gap: 8 }} className="filter-inner">
                  {types.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedType(t.id)}
                      aria-pressed={selectedType === t.id}
                      style={{
                        padding: "8px 16px",
                        borderRadius: 12,
                        border: `1.5px solid ${selectedType === t.id ? "#064e3b" : "#e2e8f0"}`,
                        background:
                          selectedType === t.id ? "#064e3b" : "#f8fafc",
                        color:
                          selectedType === t.id ? "#fff" : "#475569",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 700,
                        transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        whiteSpace: "nowrap",
                        boxShadow: selectedType === t.id ? "0 4px 14px rgba(6, 78, 59, 0.2)" : "none",
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── NUMBERS STRIP (from CMS) ──────────────────────────────── */}

      {/* ── TOURS SECTION ────────────────────────────────────────── */}
      <main className="hp-main">
        <section
          aria-label="Tour packages"
          style={{ padding: "60px 24px", background: "#fff" }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            {!isDefault ? (
              <>
                <h2
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: "clamp(22px, 5.5vw, 34px)",
                    fontWeight: 700,
                    color: "#0e1117",
                    marginBottom: 8,
                  }}
                >
                  Showing {filtered.length} Package
                  {filtered.length !== 1 ? "s" : ""}
                </h2>
                <p
                  style={{
                    color: "#64748b",
                    marginBottom: 32,
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 14,
                  }}
                >
                  Filtered by:{" "}
                  {selectedRegion !== "all" &&
                    regions.find((r) => r.id === selectedRegion)?.label}
                  {selectedType !== "all" &&
                    ` · ${types.find((t) => t.id === selectedType)?.label}`}
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill,minmax(min(100%, 280px), 1fr))",
                    gap: 24,
                  }}
                >
                  {filtered.map((tour) => (
                    <TourCard key={tour._id} tour={tour} site={dynamicSite} />
                  ))}
                </div>
                {filtered.length === 0 && (
                  <div
                    style={{
                      textAlign: "center",
                      padding: 80,
                      color: "#64748b",
                    }}
                  >
                    No packages match your filters.
                  </div>
                )}
              </>
            ) : (
              <>
                <p
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#047857",
                    textTransform: "uppercase",
                    letterSpacing: 2,
                    marginBottom: 8,
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                  }}
                >
                  Traveler Favorites
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    marginBottom: 32,
                    flexWrap: "wrap",
                    gap: 12,
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "clamp(22px, 5vw, 38px)",
                      fontWeight: 700,
                      color: "#0e1117",
                    }}
                  >
                    Bestselling Tour Packages
                  </h2>
                  <Link
                    href="/packages"
                    style={{
                      color: "#064e3b",
                      fontWeight: 700,
                      fontSize: 14,
                      textDecoration: "none",
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                    }}
                  >
                    View All Packages →
                  </Link>
                </div>
                <div className="tour-rail"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill,minmax(min(100%, 280px), 1fr))",
                    gap: 24,
                  }}
                >
                  {bestsellers.map((tour, idx) => (
                    <TourCard key={tour._id || tour.slug || idx} tour={tour} site={dynamicSite} />
                  ))}
                </div>

                {/* International Tours Section */}
                {internationalTours.length > 0 && (
                  <div style={{ marginTop: 64 }}>
                    <p
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#3b82f6",
                        textTransform: "uppercase",
                        letterSpacing: 2,
                        marginBottom: 8,
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                      }}
                    >
                      Global Adventures
                    </p>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        marginBottom: 32,
                        flexWrap: "wrap",
                        gap: 12,
                      }}
                    >
                      <h2
                        style={{
                          fontFamily: "var(--sans)",
                          fontSize: "clamp(28px, 5vw, 38px)",
                          fontWeight: 700,
                          color: "#0e1117",
                        }}
                      >
                        International Tour Packages
                      </h2>
                      <Link
                        href="/packages?region=international"
                        style={{
                          color: "#3b82f6",
                          fontWeight: 700,
                          fontSize: 14,
                          textDecoration: "none",
                          fontFamily: "Plus Jakarta Sans, sans-serif",
                        }}
                      >
                        View All International →
                      </Link>
                    </div>
                    <div className="tour-rail"
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fill,minmax(min(100%, 280px), 1fr))",
                        gap: 24,
                      }}
                    >
                      {internationalTours.map((tour, idx) => (
                        <TourCard key={tour._id || tour.slug || idx} tour={tour} site={dynamicSite} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* ── NOT SURE? (catches visitors who would otherwise leave) ── */}
        {isDefault && (
          <section aria-label="Get help choosing a trip" style={{ padding: "0 24px 56px", background: "#fff" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", background: "#064e3b", color: "#fff", borderRadius: 24, padding: "28px 24px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ flex: "1 1 260px" }}>
                <h2 style={{ fontFamily: "var(--sans)", fontSize: "clamp(20px, 5vw, 28px)", fontWeight: 800, margin: "0 0 6px", color: "#fff" }}>Not sure which trip is right for you?</h2>
                <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.88)", fontFamily: "Plus Jakarta Sans, sans-serif" }}>Tell us your budget and dates. We will suggest the best fit on WhatsApp.</p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", flex: "1 1 260px", justifyContent: "flex-end" }}>
                <a
                  href={waLink(dynamicSite, "Hi Humsafar! My budget is ___ and my dates are ___. Which trip do you suggest?", "Homepage: not sure block")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("whatsapp_click", { event_label: "not_sure_block" })}
                  style={{ flex: "1 1 200px", minHeight: 52, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999, background: "#1fb855", color: "#fff", fontWeight: 800, fontSize: 15, textDecoration: "none", fontFamily: "var(--sans)" }}
                >
                  <WhatsAppLogo size={24} /> Get a suggestion on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => { track("enquiry_open", { event_label: "not_sure_block" }); window.dispatchEvent(new Event("open-enquiry")); }}
                  style={{ flex: "1 1 140px", minHeight: 52, borderRadius: 999, background: "#E8681E", color: "#fff", border: "none", fontWeight: 800, fontSize: 15, cursor: "pointer", fontFamily: "var(--sans)" }}
                >
                  Request a call back
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ── DESTINATION CARDS ────────────────────────────────────── */}
      {isDefault && (
        <>
          <DestinationCards title="Domestic Destinations" items={destinationCards.filter((d) => d.group !== "international")} />
          <DestinationCards title="International Destinations" items={destinationCards.filter((d) => d.group === "international")} />
        </>
      )}

        {reviews.length > 0 && (
          <section style={{ maxWidth: 1156, margin: "0 auto", padding: "64px 24px 0" }}>
            <ReviewsSection reviews={reviews} reviewsUrl={dynamicSite.googleReviewsUrl} />
          </section>
        )}
        <DeferredVideoCarousel videos={videos} eyebrow={dynamicSite.videosEyebrow} title={dynamicSite.videosTitle} />

        {/* ── AEO SECTION: Direct answers for voice search ──────── */}
        <section
          aria-label="Frequently asked questions"
          style={{ padding: "60px 24px", background: "#f8fafc" }}
        >
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#7c3aed",
                textTransform: "uppercase",
                letterSpacing: 2,
                marginBottom: 10,
                fontFamily: "Plus Jakarta Sans, sans-serif",
                textAlign: "center",
              }}
            >
              Quick Answers
            </p>
            <h2
              style={{
                fontFamily: "var(--sans)",
                fontSize: 34,
                fontWeight: 700,
                color: "#0e1117",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              Common Travel Questions
            </h2>
            <p
              style={{
                color: "#64748b",
                fontSize: 14,
                marginBottom: 40,
                textAlign: "center",
                fontFamily: "Plus Jakarta Sans, sans-serif",
              }}
            >
              Direct answers to help you plan your perfect trip
            </p>
            <FAQAccordion faqs={homepageFAQs} />
          </div>
        </section>

        {/* ── BLOG SECTION ─────────────────────────────────────────── */}
        {blogs.length > 0 && (
          <section
            aria-label="Travel blog and guides"
            style={{ padding: "60px 24px", background: "#fff" }}
          >
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#047857",
                  textTransform: "uppercase",
                  letterSpacing: 2,
                  marginBottom: 8,
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                }}
              >
                Travel Knowledge
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  marginBottom: 32,
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: "clamp(28px, 5vw, 38px)",
                    fontWeight: 700,
                    color: "#0e1117",
                  }}
                >
                  From Our Travel Blog
                </h2>
                <Link
                  href="/blog"
                  style={{
                    color: "#064e3b",
                    fontWeight: 700,
                    fontSize: 14,
                    textDecoration: "none",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                  }}
                >
                  All Blog Posts →
                </Link>
              </div>
              <div className="tour-rail blog-rail"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill,minmax(min(100%, 300px), 1fr))",
                  gap: 24,
                }}
              >
                {blogs.slice(0, 3).map((blog, idx) => (
                  <BlogCard key={blog._id || blog.slug || idx} blog={blog} site={dynamicSite} />
                ))}
              </div>
              <div className="blog-cta" style={{ marginTop: 22, background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 18, padding: "16px 18px", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#7a3a12", fontFamily: "Plus Jakarta Sans, sans-serif", flex: "1 1 220px" }}>Ready to go instead of reading? Pick a trip or ask us on WhatsApp.</p>
                <div style={{ display: "flex", gap: 8, flex: "1 1 240px" }}>
                  <Link href="/packages" onClick={() => track("view_book_click", { event_label: "blog_section_cta" })} style={{ flex: 1, minHeight: 46, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999, background: "#E8681E", color: "#fff", fontWeight: 800, fontSize: 14, textDecoration: "none", fontFamily: "var(--sans)" }}>View all trips</Link>
                  <a href={waLink(dynamicSite, "Hi Humsafar! Please suggest a trip for me.", "Homepage: blog section")} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { event_label: "blog_section_cta" })} style={{ flex: 1, minHeight: 46, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999, background: "#1fb855", color: "#fff", fontWeight: 800, fontSize: 14, textDecoration: "none", fontFamily: "var(--sans)" }}><WhatsAppLogo size={22} /> WhatsApp us</a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── NEWSLETTER (SXO: Engagement signal) ─────────────────── */}
        <section
          aria-label="Newsletter signup"
          style={{
            padding: "72px 24px",
            background: "#064e3b",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.1,
            }}
          />
          <div
            style={{
              position: "relative",
              maxWidth: 560,
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#6ee7b7",
                textTransform: "uppercase",
                letterSpacing: 3,
                marginBottom: 14,
                fontFamily: "Plus Jakarta Sans, sans-serif",
              }}
            >
              Join {figure(dynamicSite.totalTravelers) || "our"} travellers
            </p>
            <h2
              style={{
                fontFamily: "var(--sans)",
                fontSize: "clamp(22px,4vw,48px)",
                color: "#fff",
                marginBottom: 16,
                lineHeight: 1.15,
              }}
            >
              {dynamicSite.newsletterTitle || "Get Exclusive Deals. Delivered Weekly."}
            </h2>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="newsletter-form"
              style={{ display: "flex", gap: 10, maxWidth: 440, margin: "0 auto" }}
            >
              <label htmlFor="newsletter-email" style={{ display: "none" }}>
                Email address for newsletter
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Your email address"
                required
                style={{
                  flex: 1,
                  padding: "14px 18px",
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.1)",
                  color: "#fff",
                  fontSize: 14,
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "#047857",
                  color: "#fff",
                  border: "none",
                  borderRadius: 12,
                  padding: "14px 22px",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  whiteSpace: "nowrap",
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <Footer dynamicSite={dynamicSite} />

      <MobileCtaBar site={dynamicSite} message="Hi Humsafar! I'd like details about your trips." source="Homepage" />

      {/* ── WHATSAPP FLOAT ───────────────────────────────────────── */}
      <a
        href={`https://wa.me/${(dynamicSite.whatsapp || '916268496389').toString().replace(/\D/g, '')}?text=${encodeURIComponent("Hi Humsafar! I want to enquire about tour packages.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="whatsapp-float pulse-glow"
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          background: "#22c55e",
          color: "#fff",
          width: 56,
          height: 56,
          borderRadius: 999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 25px rgba(34,197,94,0.45)",
          zIndex: 100,
          textDecoration: "none",
          transition: "transform 0.2s ease, background 0.2s ease",
        }}
        onClick={() => {
          if (window.gtag) {
            window.gtag("event", "whatsapp_click", {
              event_category: "Conversion",
              event_label: "Float Button",
            });
          }
        }}
      >
        <WhatsAppLogo size={46} />      </a>
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          display: inline-block;
          animation: spin 0.8s linear infinite;
        }
        .filter-scroll-container {
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .filter-scroll-container::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 640px) {
          .filter-strip-card {
            padding: 24px 16px !important;
          }
          .hero-search-form {
            border-radius: 18px !important;
            flex-direction: column !important;
            padding: 16px !important;
            gap: 12px !important;
          }
          .hero-search-form input {
            width: 100% !important;
            text-align: center !important;
            padding: 4px 0 !important;
          }
          .hero-search-form button {
            width: 100% !important;
            padding: 14px !important;
          }
          .newsletter-form {
            flex-direction: column !important;
          }
          .newsletter-form button {
            width: 100% !important;
          }
          .hero-stats {
            gap: 16px 24px !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .whatsapp-float {
             display: none !important;
          }
        }
      `}</style>
    </>
  );
}

export async function getStaticProps() {
  const data = await getFreshData();

  // SXO Optimization: Strip heavy fields (itinerary, blog body, full galleries) for homepage preview payload
  const tours = (data.TOURS || []).map(t => ({
    _id: t._id || t.id || t.slug,
    title: t.title || "",
    slug: t.slug || "",
    location: t.location || "",
    region: t.region || "domestic",
    type: t.type || "group",
    duration: t.duration || "",
    price: t.price || 0,
    oldPrice: t.oldPrice || "",
    img: t.img || "",
    bestseller: !!t.bestseller,
    departureDay: t.departureDay || "",
    seoDesc: t.seoDesc || "",
  }));

  const blogs = (data.BLOGS || []).map(b => ({
    _id: b._id || b.id || b.slug,
    title: b.title || "",
    slug: b.slug || "",
    category: b.category || "Travel Guide",
    author: b.author || "Humsafar Team",
    date: b.date || b.publishedAt || "",
    coverImage: b.coverImage || b.img || "",
    excerpt: b.excerpt || b.summary || "",
  }));

  const banners = (data.BANNERS || []).map(b => ({
    id: b.id || b._id || b.slug,
    title: b.title || "",
    hi: b.hi || "",
    sub: b.sub || "",
    url: b.url || "",
  }));

  return {
    props: {
      tours,
      blogs,
      banners,
      destinations: (data.DESTINATIONS || []).map((d) => ({ _id: d._id || d.name, name: d.name || "", group: d.group || "domestic", region: d.region || "", link: d.link || "", textColor: d.textColor || "light", image: d.image || "", alt: d.alt || "" })),
      videos: JSON.parse(JSON.stringify(data.VIDEOS || [])),
      reviews: JSON.parse(JSON.stringify(data.REVIEWS || [])),
      site: (({ email, ...rest }) => ({ ...rest, emailEnc: Buffer.from(String(email || "humsafarcommunity4@gmail.com")).toString("base64") }))(data.SITE || {}),
      seo: data.SEODATA,
    },
    // ISR: Revalidate every 60 seconds (SXO: Always fresh content)
    revalidate: 60,
  };
}
