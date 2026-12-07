import Link from "next/link";
import SEOHead from "./SEOHead";
import Navbar from "./Navbar";
import Footer from "./Footer";
import TourCard from "./TourCard";
import BlogCard from "./BlogCard";
import FAQAccordion from "./FAQAccordion";
import LeadForm from "./LeadForm";
import ReviewsSection from "./ReviewsSection";
import MobileCtaBar from "./MobileCtaBar";
import { SITE, generateOrganizationSchema, generateFAQSchema } from "../data";
import { CITIES, CITY_SLUGS } from "../data/cities";
import { DESTINATIONS, DEST_SLUGS } from "../data/destinations";
import { waLink, track } from "../lib/whatsapp";
import { SPITI_GUIDE, SPITI_TOUR, blogHref, tourHref } from "../lib/destinationGrowth";
import { CHANDIGARH_MANALI_GUIDE, CHANDIGARH_SHIMLA_GUIDE } from "../lib/himachalRouteGuides";

const himachalRoutes = [
  { title: "Manali, Solang and Sissu", href: "/manali-tour-packages", text: "Compare Manali stays, trips for couples and itineraries that cross the Atal Tunnel when roads allow." },
  { title: "Spiti Valley", href: "/spiti-tour-packages", text: "Compare the full circuit, the shorter Manali route and the winter route through Shimla and Kinnaur." },
  { title: "Kasol and Parvati Valley", href: "/kasol-tour-packages", text: "Look here for river walks, Manikaran and trips with a Kheerganga trek." },
  { title: "Jibhi and Tirthan Valley", href: "/jibhi-tour-packages", text: "Compare village stays and itineraries that include Jalori Pass or a walk to Serolsar Lake." },
];

const spitiRoutes = [
  { slug: SPITI_TOUR, title: "Spiti full circuit", text: "Starts in Delhi. Enter Spiti through Shimla and Kinnaur, visit Tabo and Kaza, then return via Chandratal and Manali if the roads are open." },
  { slug: "spiti-short-circuit-tour-7-days-6-nights", title: "Spiti short circuit via Manali", text: "Starts in Delhi with a rest day in Manali. Continue towards Kaza and return through Manali, with Kunzum Pass and Chandratal subject to road access." },
  { slug: "winter-spiti-group-trip-delhi-to-delhi", title: "Winter Spiti from Delhi", text: "Travels through Shimla and Kinnaur in both directions. The package counts the mountain itinerary separately from the two overnight buses between Delhi and Shimla." },
];

// "<Destination> tour packages" page. With a `city`, it becomes "<Destination> tour packages from <city>".
export default function DestinationLanding({ dest: slug, tours = [], guides = [], reviews = [], site: freshSite, seo: seoData, minPrice, city }) {
  const d = DESTINATIONS[slug];
  const site = freshSite?.whatsapp ? freshSite : SITE;
  const c = city ? CITIES[city] : null;
  const base = `/${slug}-tour-packages`;
  const path = c ? `${base}/${city}` : base;
  const from = c ? ` from ${c.name}` : "";
  const isSpitiHub = slug === "spiti" && !c;
  const isHimachalHub = slug === "himachal";
  const isRegionalHub = isSpitiHub || isHimachalHub;
  const availableSpitiRoutes = isSpitiHub ? spitiRoutes.map((route) => ({ ...route, tour: tours.find((tour) => tour.slug === route.slug) })).filter(({ tour }) => tour) : [];
  const message = slug === "spiti"
    ? `Hi Humsafar! I’d like a Spiti Valley package quote${from}.\nTravel month: __\nTravellers: __\nRoute (full, short, winter or undecided): __`
    : `Hi Humsafar! I want to know about ${d.name} tour packages${from}.`;

  const faqs = [
    ...(!isHimachalHub ? [{
      q: `How much does a ${d.short} tour package${from} cost?`,
      a: minPrice
        ? `Our ${d.short} packages currently start from ₹${Number(minPrice).toLocaleString("en-IN")} per person${c ? `, from Delhi. Add your travel to Delhi from ${c.name}` : ""}. The final price depends on the trip length, the season and room sharing, and each package above shows its own price.`
        : `The price depends on the trip length, the season and room sharing. Message us on WhatsApp for the latest ${d.short} rates and batch dates.`,
    }] : []),
    ...(c
      ? [
          { q: `How do I reach the Delhi pickup from ${c.name}?`, a: c.reach },
          { q: `Can I join a ${d.short} group trip from ${c.name} on my own?`, a: "Yes. Our batches are open to solo travellers, and a trip captain travels with the group. You do not need to bring friends." },
        ]
      : []),
    ...d.faqs,
    { q: `How do I book a ${d.short} trip with Humsafar Community?`, a: "Pick an itinerary and ask about dates on WhatsApp, or use the callback form. The team can confirm availability, the total for your party and what is included before you book." },
  ];

  const schemas = [
    generateOrganizationSchema(site),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${d.name} Tour Packages${from}`,
      itemListElement: tours.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: `${site.url}/packages/${t.slug}` })),
    },
    generateFAQSchema(faqs, site),
  ];

  const crumbs = [{ name: "Home", path: "/" }, ...(isSpitiHub ? [{ name: "Himachal Tour Packages", path: "/himachal-tour-packages" }] : []), { name: `${d.short} Tour Packages`, path: base }, ...(c ? [{ name: c.name, path }] : [])];
  const section = { maxWidth: 1100, margin: "0 auto", padding: "0 20px" };
  const h2 = { fontSize: "clamp(24px, 4vw, 32px)", color: "#0e1117", marginBottom: 16 };
  const p = { fontSize: 17, lineHeight: 1.8, color: "#475569", marginBottom: 16, maxWidth: 720 };
  const btn = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: "0 26px", borderRadius: 999, fontWeight: 700, fontSize: 15, textDecoration: "none" };
  const pill = { ...btn, minHeight: 44, border: "2px solid #064e3b", color: "#064e3b", background: "#fff" };
  const intro = c
    ? `Planning ${d.short} from ${c.name}? Our group trips leave from Delhi. ${c.reach.split(". ")[0]}. Then you join the batch and travel with a trip captain, with stays and road travel planned.`
    : isSpitiHub
      ? "Compare Spiti Valley group trips from Delhi. Choose the full circuit, the shorter Manali route or a winter trip via Shimla and Kinnaur. Check the duration, starting price and seasonal road access before you pick your dates."
      : d.heroLine;

  return (
    <>
      <SEOHead
        title={isHimachalHub ? "Himachal Tour Packages | Manali, Spiti & More" : isSpitiHub ? "Spiti Valley Tour Packages | Full, Short & Winter Trips" : `${d.name} Tour Packages${from} 2026 | Humsafar Community`}
        description={
          c
            ? `${d.name} group tour packages${from}: fly to Delhi, join a weekly batch and travel with a trip captain. Compare itineraries, prices and dates.`
            : isHimachalHub
              ? "Compare Himachal tour packages for Manali, Spiti, Kasol and Jibhi. Check trip length, prices, Delhi pickup, accommodation and inclusions."
            : isSpitiHub
              ? "Compare full-circuit, short-circuit and winter Spiti Valley trips from Delhi. Check the Shimla and Manali routes, prices and district road status."
              : `Book ${d.name} group tour packages with weekly departures from Delhi and an experienced trip captain. Compare itineraries, prices and dates.`
        }
        keywords={`${d.short} tour packages${from}, ${d.short} group tour${from}, ${d.name} trip`}
        url={path}
        schemas={schemas}
        breadcrumbs={crumbs}
        site={site}
        seo={seoData}
      />
      <Navbar site={site} isSolid={true} />

      <main style={{ background: "#f8fafc", paddingBottom: 72 }}>
        <section style={{ background: "#064e3b", color: "#fff", padding: "120px 0 56px", borderRadius: "0 0 32px 32px" }}>
          <div style={section}>
            <h1 style={{ color: "#fff", fontSize: "clamp(30px, 7vw, 54px)", marginBottom: 16 }}>{d.name} Tour Packages{from}{isRegionalHub ? "" : " 2026"}</h1>
            <p style={{ fontSize: "clamp(16px, 2.4vw, 19px)", lineHeight: 1.7, color: "rgba(255,255,255,0.92)", maxWidth: 680, marginBottom: 28 }}>{intro}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href={isRegionalHub ? "#packages" : "#callback"} style={{ ...btn, background: "#fff", color: "#064e3b" }}>{isRegionalHub ? "Compare trips" : "Get a callback"}</a>
              <a href={waLink(site, message, path)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { event_label: path })} style={{ ...btn, background: "#047857", color: "#fff" }}>{slug === "spiti" ? "Get a Spiti quote on WhatsApp" : isRegionalHub ? "Enquire on WhatsApp" : "Book on WhatsApp"}</a>
            </div>
          </div>
        </section>

        {isHimachalHub && (
          <section aria-labelledby="himachal-routes" style={{ ...section, paddingTop: 48 }}>
            <h2 id="himachal-routes" style={h2}>Choose a Himachal route</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 16 }}>
              {himachalRoutes.map(({ href, title, text }) => (
                <article key={href} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 18 }}>
                  <h3 style={{ fontSize: 19, margin: "0 0 8px" }}><Link href={href}>{title}</Link></h3>
                  <p style={{ ...p, fontSize: 15, margin: 0 }}>{text}</p>
                </article>
              ))}
            </div>
            <p style={{ ...p, marginTop: 16 }}>
              Starting in Chandigarh? Compare the <Link href={blogHref(CHANDIGARH_SHIMLA_GUIDE)}>routes to Shimla by road or train</Link>
              {" and the "}<Link href={blogHref(CHANDIGARH_MANALI_GUIDE)}>driving route to Manali</Link>.
            </p>
          </section>
        )}

        <section id="packages" style={{ ...section, paddingTop: 48, scrollMarginTop: 88 }}>
          <h2 style={h2}>{isHimachalHub ? "Compare Himachal tour packages and prices" : isSpitiHub ? "Compare Spiti Valley group trips" : `${d.short} group trips`}</h2>
          {isSpitiHub && (
            <>
              {availableSpitiRoutes.length > 0 && (
                <ul style={{ ...p, paddingLeft: 22, maxWidth: 900 }}>
                  {availableSpitiRoutes.map(({ slug: tourSlug, title, text, tour }) => (
                    <li key={tourSlug} style={{ marginBottom: 10 }}>
                      <Link href={tourHref(tourSlug)}>{title}</Link>
                      {tour.duration && <> · {tour.duration}</>}
                      {Number(tour.price) > 0 && <> · From ₹{Number(tour.price).toLocaleString("en-IN")} per person</>}
                      <br />{text}
                    </li>
                  ))}
                </ul>
              )}
              <p style={p}>
                Read our <Link href={blogHref(SPITI_GUIDE)}>Spiti Valley travel guide</Link> for Kaza, Key Monastery and Tabo.
                Check the <a href="https://hplahaulspiti.nic.in/road-status/">district road status</a> before booking a route through Kunzum Pass.
              </p>
            </>
          )}
          {isHimachalHub && <p style={p}>Open a package to see where it starts, what the price covers and which dates you can enquire about. Check the room-sharing basis before comparing rates.</p>}
          {tours.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: 24 }}>
              {tours.map((t) => <TourCard key={t._id || t.slug} tour={t} />)}
            </div>
          ) : (
            <p style={p}>New {d.short} dates are being added. See <Link href="/packages">all packages</Link> or message us on WhatsApp for the next batch.</p>
          )}
        </section>

        {c && (
          <section style={{ ...section, paddingTop: 56 }}>
            <h2 style={h2}>Getting from {c.name} to Delhi</h2>
            <p style={p}>{c.reach}</p>
            <p style={p}>The Delhi pickup point is shown on each package page. If you are unsure about your flight or train timings, message us before you book.</p>
          </section>
        )}

        {reviews.length > 0 && (
          <section style={{ ...section, paddingTop: 56 }}>
            <ReviewsSection reviews={reviews} reviewsUrl={site.googleReviewsUrl} />
          </section>
        )}

        <section style={{ ...section, paddingTop: 56 }}>
          <h2 style={h2}>What a {d.short} trip covers</h2>
          {d.covers.map((t) => <p key={t} style={p}>{t}</p>)}
          <p style={p}>
            {isHimachalHub ? (
              <>For Manali sightseeing, see the <Link href="/blog/manali-to-sissu-day-trip-guide">Manali to Sissu distance guide</Link> or check <Link href="/blog/hadimba-devi-temple-manali-history-timings-and-visitor-guide">Hadimba Temple visiting hours</Link>. Planning around Kaza? Start with the <Link href={blogHref(SPITI_GUIDE)}>Spiti Valley travel guide</Link>. You can also enquire about a <Link href="/custom-trips">custom trip</Link>.</>
            ) : (
              <>See more <Link href="/himachal-tour-packages">Himachal tour packages</Link>, compare <Link href="/manali-tour-packages">Manali packages</Link>, or plan a <Link href="/custom-trips">custom trip</Link>.</>
            )}
          </p>
        </section>

        <section id="callback" style={{ ...section, paddingTop: 56, maxWidth: 760 }}>
          <LeadForm site={site} source={path} trip={`${d.name} tour package${from}`} title={`Plan your ${d.short} trip${from}`} />
        </section>

        {guides.length > 0 && (
          <section style={{ ...section, paddingTop: 56 }}>
            <h2 style={h2}>{d.short} travel guides</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: 24 }}>
              {guides.map((b) => <BlogCard key={b._id || b.slug} blog={b} />)}
            </div>
          </section>
        )}

        <section style={{ ...section, paddingTop: 56 }}>
          <h2 style={h2}>{d.short} trip questions</h2>
          <div style={{ maxWidth: 820 }}>
            <FAQAccordion faqs={faqs} defaultOpen={null} />
          </div>
        </section>

        <section style={{ ...section, paddingTop: 56 }}>
          {!isHimachalHub && (
            <>
              <h2 style={{ ...h2, fontSize: 22 }}>{d.short} packages from other cities</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {c && <Link href={base} style={pill}>All {d.short} packages</Link>}
                {CITY_SLUGS.filter((s) => s !== city).map((s) => (
                  <Link key={s} href={`${base}/${s}`} style={pill}>{CITIES[s].name}</Link>
                ))}
              </div>
            </>
          )}
          <h2 style={{ ...h2, fontSize: 22, marginTop: 32 }}>More destinations</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/manali-tour-packages" style={pill}>Manali</Link>
            {DEST_SLUGS.filter((s) => s !== slug).map((s) => (
              <Link key={s} href={`/${s}-tour-packages`} style={pill}>{DESTINATIONS[s].short}</Link>
            ))}
          </div>
        </section>
      </main>

      <MobileCtaBar site={site} message={message} source={path} />
      <Footer dynamicSite={site} />
    </>
  );
}
