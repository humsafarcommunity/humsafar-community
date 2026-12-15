import Link from "next/link";
import Image from "next/image";
import SEOHead from "./SEOHead";
import Navbar from "./Navbar";
import Footer from "./Footer";
import TourCard from "./TourCard";
import BlogCard from "./BlogCard";
import FAQAccordion from "./FAQAccordion";
import LeadForm from "./LeadForm";
import ReviewsSection from "./ReviewsSection";
import MobileCtaBar from "./MobileCtaBar";
import ManaliPackageComparison from "./ManaliPackageComparison";
import { SITE, generateOrganizationSchema, generateFAQSchema } from "../data";
import { CITIES, CITY_SLUGS } from "../data/cities";
import { waLink, track } from "../lib/whatsapp";
import { CHANDIGARH_HIMACHAL_TOUR, MANALI_DELHI_TOUR, SISSU_DISTANCE, SISSU_ITINERARY, SISSU_TOUR, SOLANG_GUIDE, blogHref, tourHref } from "../lib/destinationGrowth";
import { MANALI_COUPLE_PATH, MANALI_COUPLE_PRICE, MANALI_COUPLE_SLUG } from "../lib/manaliCouple";

// The Manali keyword page. With a `city`, it becomes "Manali tour packages from <city>".
export default function ManaliLanding({ tours = [], themes = [], guides = [], reviews = [], site: freshSite, seo: seoData, minPrice, city }) {
  const site = freshSite?.whatsapp ? freshSite : SITE;
  const c = city ? CITIES[city] : null;
  const path = c ? `/manali-tour-packages/${city}` : "/manali-tour-packages";
  const from = c ? ` from ${c.name}` : "";
  const isBangalore = city === "bangalore";
  const isMumbaiOrPune = city === "mumbai" || city === "pune";
  const message = `Hi Humsafar! I’d like a Manali package quote${from}.\nTravel dates: __\nTravellers: __\nDeparture city: ${c?.name || "__"}\nTrip type (group or private): __`;
  const hasCouplePackage = tours.some((tour) => tour.slug === MANALI_COUPLE_SLUG);
  const hasDelhiPackage = tours.some((tour) => tour.slug === MANALI_DELHI_TOUR);
  const hasSissuPackage = tours.some((tour) => tour.slug === SISSU_TOUR);
  const hasComparison = !c && tours.length > 0;
  const kasolTrip = (!c || city === "gwalior") && tours.find((tour) => tour.slug === "manali-kasol-tour-package-from-delhi-3-nights-4-days");
  const packageShortcuts = kasolTrip ? themes.map((theme) => theme.key === "kasol"
    ? { ...theme, blurb: city === "gwalior" ? "Four days from Delhi, with two nights in Manali and one in Kasol" : "Four days with two nights in Manali and one in Kasol", href: tourHref(kasolTrip.slug), kind: "Trip" }
    : theme) : themes;
  const tripChoices = c ? [] : [
    {
      slug: MANALI_DELHI_TOUR,
      heading: "Delhi group trips",
      description: "The six-day Manali and Kasol group trip includes return transport from Delhi, three stay nights and two nights on the road.",
      action: "View the Delhi group itinerary",
    },
    {
      slug: CHANDIGARH_HIMACHAL_TOUR,
      heading: "Private trips from Chandigarh",
      description: "Start and finish in Chandigarh. Spend two nights in Shimla, one in Kasol and two in Manali, with daytime road transfers planned.",
      action: "View the Chandigarh private itinerary",
    },
    {
      slug: MANALI_COUPLE_SLUG,
      heading: "Manali honeymoons",
      description: "Take a private seven-day trip for two that starts and ends in Manali.",
      action: "View the honeymoon itinerary",
    },
  ].flatMap((choice) => {
    const tour = tours.find(({ slug }) => slug === choice.slug);
    return tour ? [{ ...choice, image: tour.img }] : [];
  });
  const groupPrices = tours
    .filter((tour) => tour.type === "group")
    .map((tour) => Number(tour.price))
    .filter((price) => Number.isFinite(price) && price > 0);
  const groupStartingPrice = !c && groupPrices.length
    ? `₹${Math.min(...groupPrices).toLocaleString("en-IN")}`
    : "";
  const hubTitle = groupStartingPrice
    ? `Manali Tour Packages from ${groupStartingPrice} | Humsafar Community`
    : "Manali Tour Packages with Prices | Humsafar Community";

  const faqs = [
    {
      q: `How much does a Manali tour package${from} cost?`,
      a: c && minPrice
        ? `Our Manali packages currently start from ₹${Number(minPrice).toLocaleString("en-IN")} per person, from Delhi. Add your travel to Delhi from ${c.name}. The final price depends on the trip length, the season and how many people share a room, and each package above shows its own price.`
        : hasComparison
        ? `${groupStartingPrice ? `Listed group prices start at ${groupStartingPrice} per person.` : "Compare each itinerary’s listed price."}${hasCouplePackage ? ` The seven-day Manali honeymoon package is listed at ${MANALI_COUPLE_PRICE} for two.` : ""} Check each package for taxes and confirm the total for your dates and room sharing.`
        : "The price depends on trip length, travel dates and room sharing. Message us on WhatsApp for the latest rates.",
    },
    ...(c
      ? [
          { q: `How do I reach the Delhi pickup from ${c.name}?`, a: c.reach },
          { q: `Can I join a Manali group trip from ${c.name} on my own?`, a: "Yes. Our batches are open to solo travellers, and a trip captain travels with the group. You do not need to bring friends." },
        ]
      : []),
    { q: "What is the best time to visit Manali?", a: "March to June is pleasant and green, with open roads and clear mountain views. December to February is for snow, with cold nights and some road closures. July to September is the monsoon, when landslides can disrupt travel. Our month-by-month guide has the details." },
    { q: "How many days are enough for Manali?", a: "Four to six days covers Manali's main sights: Solang Valley, Hidimba Temple, Old Manali and the Atal Tunnel side trip to Sissu. Add one or two days if you want to include Kasol or Jibhi." },
    { q: "How far is Manali from Delhi, and how do I get there?", a: "Manali is about 540 km from Delhi, roughly 12 to 14 hours by road. Our group trips leave from Delhi on batch dates, so you travel with the group instead of arranging transport yourself." },
    { q: "Do I need a permit for Rohtang Pass?", a: "Yes, vehicles need a permit to go to Rohtang Pass, and the rules and daily limits change from season to season. The pass is usually closed in winter. Check the inclusions of the package you pick, and confirm current rules before you travel." },
    ...(!c ? [
      { q: "Can couples book a Manali tour package?", a: hasCouplePackage ? `The private seven-day Manali honeymoon itinerary starts and ends in Manali and costs ${MANALI_COUPLE_PRICE} total for two. Confirm your travel dates, hotel and local transport with our team.` : "Couples can enquire about a listed group departure or ask for a private itinerary. Confirm room sharing, accommodation and travel dates with our team." },
      { q: "What is included in a Manali tour package from Delhi?", a: hasDelhiPackage ? "The six-day Manali and Kasol group tour includes return transport from Delhi, three stay nights, six meals and listed sightseeing. Two nights are spent on the road. Check the package terms for optional activities and confirm the pickup point for your departure." : "Inclusions vary by trip. Check the itinerary for pickup, transfers, stay nights, meals and sightseeing, and ask about any optional costs before booking." },
      { q: "Are Manali packages suitable for groups and solo travellers?", a: "Our group-trip options can suit solo travellers and friends travelling together. Check the minimum group size, room sharing, available departure and itinerary details of the specific package." },
    ] : []),
    { q: "How do I book a Manali trip with Humsafar Community?", a: "Pick a package, choose your departure date and tap Book on WhatsApp, or leave your number in the callback form and we will message you. No payment is needed to enquire." },
  ];

  const schemas = [
    generateOrganizationSchema(site),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Manali Tour Packages${from}`,
      itemListElement: tours.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: `${site.url}/packages/${t.slug}` })),
    },
    generateFAQSchema(faqs, site),
  ];

  const crumbs = [{ name: "Home", path: "/" }, { name: "Manali Tour Packages", path: "/manali-tour-packages" }, ...(c ? [{ name: c.name, path }] : [])];
  const section = { maxWidth: 1100, margin: "0 auto", padding: "0 20px" };
  const h2 = { fontSize: "clamp(24px, 4vw, 32px)", color: "#0e1117", marginBottom: 16 };
  const p = { fontSize: 17, lineHeight: 1.8, color: "#475569", marginBottom: 16, maxWidth: 720 };
  const btn = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: "0 26px", borderRadius: 999, fontWeight: 700, fontSize: 15, textDecoration: "none" };

  return (
    <>
      <SEOHead
        title={isBangalore ? "Manali Tour Packages from Bangalore | Delhi Pickup & Prices" : isMumbaiOrPune ? `Manali Tour Packages from ${c.name} | Join from Delhi` : c ? `Manali Tour Packages${from} | Prices, Dates & Itineraries | Humsafar` : hubTitle}
        description={
          isBangalore
            ? "Compare Manali tour packages from Bangalore via Delhi. Explore group itineraries, prices, inclusions and pickup details. Flights to Delhi are separate unless stated." 
            : isMumbaiOrPune
            ? `Compare Manali group tour packages from ${c.name} via Delhi. Review available itineraries, Delhi pickup details, per-person prices and exclusions. Travel to Delhi is separate.`
            : c
            ? `Manali group tour packages${from}: fly to Delhi, join a weekly batch and travel with a trip captain. Compare itineraries, prices and dates.`
            : `Compare Manali tour packages${groupStartingPrice ? ` from ${groupStartingPrice} per person` : ""}. Check Delhi transfers, stay nights, GST and private trips for two.`
        }
        keywords={`Manali tour packages${from}, Manali group tour${from}, Manali trip package prices, Manali itinerary`}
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
            <h1 style={{ color: "#fff", fontSize: "clamp(30px, 7vw, 54px)", marginBottom: 16 }}>Manali Tour Packages{from}: Prices, Itineraries & Dates</h1>
            <p style={{ fontSize: "clamp(16px, 2.4vw, 19px)", lineHeight: 1.7, color: "rgba(255,255,255,0.92)", maxWidth: 680, marginBottom: 28 }}>
              {c ? c.intro : <>
                {groupStartingPrice && <>Group trips from <strong>{groupStartingPrice} per person</strong>. </>}
                Compare Delhi group trips, private trips from Chandigarh and Manali honeymoons by stay nights, transfers, inclusions and taxes.
              </>}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href={hasComparison ? "#compare-prices" : "#packages"} style={{ ...btn, background: "#fff", color: "#064e3b" }}>Compare packages & prices</a>
              <a href="#callback" style={{ ...btn, background: "#d1fae5", color: "#064e3b" }}>Get a callback</a>
              <a href={waLink(site, message, path)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { event_label: path })} style={{ ...btn, background: "#047857", color: "#fff" }}>Get a Manali quote on WhatsApp</a>
            </div>
          </div>
        </section>

        {tripChoices.length > 0 && (
          <section aria-labelledby="manali-trip-types" style={{ ...section, paddingTop: 36 }}>
            <h2 id="manali-trip-types" style={h2}>Find your kind of Manali trip</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 18 }}>
              {tripChoices.map((choice) => (
                <article key={choice.slug} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, overflow: "hidden" }}>
                  {choice.image && (
                    <div style={{ position: "relative", aspectRatio: "2 / 1", background: "#e2e8f0" }}>
                      <Image src={choice.image} alt="" fill quality={60} sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 850px) 50vw, 350px" style={{ objectFit: "cover" }} />
                    </div>
                  )}
                  <div style={{ padding: 20 }}>
                    <h3 style={{ fontSize: 21, color: "#064e3b", margin: "0 0 8px" }}>{choice.heading}</h3>
                    <p style={{ color: "#475569", lineHeight: 1.6, margin: "0 0 10px" }}>{choice.description}</p>
                    <Link
                      href={tourHref(choice.slug)}
                      onClick={() => track("view_book_click", { event_label: `manali_hub_trip_choice_${choice.slug}` })}
                      style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontWeight: 800, color: "#065f46", textDecoration: "underline", textUnderlineOffset: 3 }}
                    >
                      {choice.action}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {hasComparison && (
          <section id="compare-prices" aria-labelledby="compare-prices-heading" style={{ ...section, paddingTop: 48, scrollMarginTop: 88 }}>
            <h2 id="compare-prices-heading" style={h2}>Compare Manali tour packages and prices</h2>
            <ManaliPackageComparison tours={tours} site={site} />
          </section>
        )}

        <section id="packages" style={{ ...section, paddingTop: 48, scrollMarginTop: 88 }}>
          <h2 style={h2}>{c ? "Compare Manali tour packages, prices and itineraries" : "Choose your Manali itinerary"}</h2>
          {c && <p style={{ ...p, maxWidth: 900 }}>Compare each itinerary by pickup point, overnight stops and inclusions. Open the package for prices, dates, room sharing and exclusions before enquiring.</p>}
          {tours.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: 24 }}>
              {tours.map((t) => <TourCard key={t._id || t.slug} tour={t} />)}
            </div>
          ) : (
            <p style={p}>See <Link href="/packages">all packages</Link> or message us on WhatsApp for the next Manali batch.</p>
          )}
        </section>

        {packageShortcuts.length > 0 && (
          <section aria-label="Popular Manali trips" style={{ ...section, paddingTop: 48 }}>
            <h2 style={h2}>Popular Manali trips</h2>
            <p style={{ ...p, marginBottom: 20 }}>Not sure which Manali plan fits you? Start with what you are travelling for.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", gap: 14 }}>
              {packageShortcuts.map((th) => (
                <Link key={th.key} href={th.href} onClick={() => track("manali_theme_click", { event_label: th.key })} style={{ display: "block", padding: "18px 18px 16px", borderRadius: 18, background: "#fff", border: "1px solid #e2e8f0", textDecoration: "none", boxShadow: "0 4px 14px rgba(15,23,42,0.05)" }}>
                  <strong style={{ display: "block", fontSize: 18, color: "#064e3b", marginBottom: 4 }}>{th.label}</strong>
                  <span style={{ display: "block", fontSize: 14, lineHeight: 1.5, color: "#475569", marginBottom: 10 }}>{th.blurb}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#047857" }}>{th.kind === "Trip" ? "See the trip" : "Read the guide"} →</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {isMumbaiOrPune && (
          <section aria-label={`${c.name} to Manali travel and booking guide`} style={{ ...section, paddingTop: 56 }}>
            <h2 style={h2}>Planning a Manali tour package from {c.name}?</h2>
            <p style={p}>
              The Manali group packages shown here generally start from Delhi, not {c.name}.
              Compare the day-by-day itineraries and inclusions first, and confirm your
              Delhi pickup point and departure time before booking travel from {c.name}.
            </p>
            <h3 style={{ fontSize: 20, color: "#0e1117", margin: "18px 0 10px" }}>Your {c.name} to Manali travel checklist</h3>
            <ol style={{ color: "#334155", fontSize: 16, lineHeight: 1.85, paddingLeft: 24 }}>
              <li>Choose a listed Manali package and check its duration, room-sharing options, inclusions and exclusions.</li>
              <li>Confirm the Delhi pickup location, exact departure time and any transfer arrangements with Humsafar Community.</li>
              <li>Compare suitable flights or trains from {c.name} to Delhi. Your travel to Delhi is separate unless your quoted package explicitly includes it.</li>
              <li>Check the return arrival in Delhi before booking the journey back to {c.name}.</li>
            </ol>
            <p style={p}>The advertised package price is not automatically an all-inclusive {c.name}–Manali price. Request a quote with your travel month, group size and preferred pickup to confirm the total.</p>
            <Link href="#callback" onClick={() => track("city_quote_intent", { event_label: city })} style={{ ...btn, background: "#064e3b", color: "#fff" }}>
              Request a {c.name} to Manali quote
            </Link>
          </section>
        )}

        {isBangalore && (
          <section aria-label="Bangalore to Manali group travel plan" style={{ ...section, paddingTop: 56 }}>
            <h2 style={h2}>How to book a Manali trip from Bangalore</h2>
            <p style={p}>Humsafar group tours depart from Delhi rather than Bangalore. Plan your own travel to the confirmed Delhi pickup point, then join the Manali itinerary shown in your chosen package.</p>
            <ol style={{ color: "#334155", fontSize: 16, lineHeight: 1.9, paddingLeft: 24, marginBottom: 16 }}>
              <li>Compare the listed Manali packages, duration, accommodation and inclusions.</li>
              <li>Ask our team to confirm the Delhi pickup location and departure date for your batch.</li>
              <li>Arrange Bangalore-to-Delhi flights or trains separately; confirm whether any transfers are included before paying.</li>
            </ol>
            <p style={p}>A displayed package price does not automatically include flights from Bangalore. Request an individual quote if you need help planning the complete journey.</p>
            <Link href="#callback" onClick={() => track("city_quote_intent", { event_label: "bangalore" })} style={{ ...btn, color: "#fff", background: "#064e3b" }}>Ask for a Bangalore–Manali quote</Link>
          </section>
        )}

        {c && (
          <section style={{ ...section, paddingTop: 56 }}>
            <h2 style={h2}>Getting from {c.name} to Delhi</h2>
            <p style={p}>{c.reach}</p>
            <p style={p}>The Delhi pickup point is shown on each package page. If you are unsure about your flight or train timings, message us before you book.</p>
          </section>
        )}

        {!c && (
          <section aria-label="Compare Manali packages by travel style" style={{ ...section, paddingTop: 56 }}>
            <h2 style={h2}>Manali trips from Delhi and trips for couples</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 18 }}>
              {[
                {
                  title: "Manali trip package from Delhi",
                  body: hasDelhiPackage ? "The six-day group trip lists pickup at Majnu Ka Tilla in Delhi, two hotel nights in Manali and one night in Kasol. The remaining two nights are on the road. Confirm pickup and return times for your batch." : "Ask which Delhi departures are available for your dates. Confirm the pickup point and return time before arranging onward travel.",
                  link: hasDelhiPackage ? tourHref(MANALI_DELHI_TOUR) : "#callback",
                  cta: hasDelhiPackage ? "See the Manali and Kasol package from Delhi" : "Ask about Delhi departures",
                },
                {
                  title: "Manali holiday package for couples",
                  body: hasCouplePackage ? `The private seven-day trip starts and ends in Manali. The price is ${MANALI_COUPLE_PRICE} total for two travellers. Arrange your own travel to Manali and confirm the hotel and dates when you enquire.` : "Tell us your dates and starting city. Ask about accommodation, local sightseeing and transport for two.",
                  link: hasCouplePackage ? MANALI_COUPLE_PATH : "#callback",
                  cta: hasCouplePackage ? "See the seven-day Manali honeymoon package" : "Request a quote for two",
                },
                {
                  title: "Solang Valley and Sissu",
                  body: "Check which day crosses the Atal Tunnel and how the itinerary handles changes in road access. Ask about paid activities before you book.",
                  link: hasSissuPackage ? tourHref(SISSU_TOUR) : blogHref(SISSU_ITINERARY),
                  cta: hasSissuPackage ? "See the Manali, Solang and Sissu itinerary" : "Plan a Sissu day trip",
                },
              ].map((option) => (
                <article key={option.title} style={{ borderRadius: 18, border: "1px solid #d1d5db", padding: 22, background: "#fff" }}>
                  <h3 style={{ fontSize: 20, color: "#064e3b", margin: "0 0 12px" }}>{option.title}</h3>
                  <p style={{ ...p, fontSize: 15, lineHeight: 1.7 }}>{option.body}</p>
                  <Link href={option.link} style={{ color: "#065f46", fontWeight: 800, textDecoration: "underline", textUnderlineOffset: 3 }}>{option.cta}</Link>
                </article>
              ))}
            </div>
            <h3 style={{ fontSize: 21, color: "#0e1117", margin: "28px 0 10px" }}>What affects Manali package prices?</h3>
            <p style={{ ...p, maxWidth: 950 }}>
              Compare quotes for the same dates, room sharing and number of stay nights. Ask what you’ll pay in total, including taxes, any transfers and optional activities you plan to book.
            </p>
          </section>
        )}

        {reviews.length > 0 && (
          <section style={{ ...section, paddingTop: 56 }}>
            <ReviewsSection reviews={reviews} reviewsUrl={site.googleReviewsUrl} />
          </section>
        )}

        <section style={{ ...section, paddingTop: 56 }}>
          <h2 style={h2}>What a Manali trip covers</h2>
          <p style={p}>
            Most trips split the days between Manali town and the valleys around it. Solang Valley is the adventure stop for snow and ropeway rides. Hidimba Temple sits in a cedar forest in the old town. Old Manali has the cafes and the river walks. A day trip through the Atal Tunnel takes you to Sissu and the Lahaul side of the mountains.
          </p>
          {!c && (
            <p style={p}>
              Use the <Link href={blogHref(SISSU_DISTANCE)}>Manali to Sissu distance and drive-time guide</Link> to plan the drive, the <Link href={blogHref(SISSU_ITINERARY)}>Atal Tunnel and Sissu day-trip guide</Link> for stops and transport, and the <Link href={blogHref(SOLANG_GUIDE)}>Solang Valley guide</Link> for activities.
            </p>
          )}
          <p style={p}>
            Want more than Manali? Many travellers pair it with Kasol, Jibhi or Spiti. See our <Link href="/himachal-tour-packages">Himachal tour packages</Link>, or build your own with a <Link href="/custom-trips">custom trip</Link>.
          </p>
        </section>

        <section id="callback" style={{ ...section, paddingTop: 56, maxWidth: 760 }}>
          <LeadForm site={site} source={path} trip={`Manali tour package${from}`} title={`Plan your Manali trip${from}`} />
        </section>

        {guides.length > 0 && (
          <section style={{ ...section, paddingTop: 56 }}>
            <h2 style={h2}>Manali travel guides</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: 24 }}>
              {guides.map((b) => <BlogCard key={b._id || b.slug} blog={b} />)}
            </div>
          </section>
        )}

        <section style={{ ...section, paddingTop: 56 }}>
          <h2 style={h2}>Manali trip questions</h2>
          <div style={{ maxWidth: 820 }}>
            <FAQAccordion faqs={faqs} defaultOpen={null} />
          </div>
        </section>

        <section style={{ ...section, paddingTop: 56 }}>
          <h2 style={{ ...h2, fontSize: 22 }}>Manali packages from other cities</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {c && <Link href="/manali-tour-packages" style={{ ...btn, minHeight: 44, border: "2px solid #064e3b", color: "#064e3b", background: "#fff" }}>All Manali packages</Link>}
            {CITY_SLUGS.filter((s) => s !== city).map((s) => (
              <Link key={s} href={`/manali-tour-packages/${s}`} style={{ ...btn, minHeight: 44, border: "2px solid #064e3b", color: "#064e3b", background: "#fff" }}>{CITIES[s].name}</Link>
            ))}
          </div>
        </section>
      </main>

      <MobileCtaBar site={site} message={message} source={path} />
      <Footer dynamicSite={site} />
    </>
  );
}
