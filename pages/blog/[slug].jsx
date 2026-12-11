// pages/blog/[slug].jsx — Travel guide (blog post) page with full SEO/AEO/GEO/AIO
import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import SEOHead from "../../components/SEOHead";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TourCard from "../../components/TourCard";
import MobileCtaBar from "../../components/MobileCtaBar";
import { ReadProgress, TripCta, AskCta } from "../../components/BlogCtas";
import { track, waLink as buildWhatsAppLink } from "../../lib/whatsapp";
import { GIcon, Swoosh, Testimonials, Faq, iconFor } from "../../components/GuideBits";
import { toursForBlog, slimTour } from "../../lib/related";
import { RichBlocks, inline } from "../../lib/richText";
import { guidePlace, guideHeadings, guideTiles, isThingsToDo, packagesHref, tourPerks, slugify } from "../../lib/guide";
import { figure } from "../../lib/figure";
import WhatsAppLogo from "../../components/WhatsAppLogo";
import { MANALI_COUPLE_PATH, MANALI_COUPLE_PRICE, MANALI_COUPLE_SLUG } from "../../lib/manaliCouple";
import { CHANDIGARH_MANALI_GUIDE, CHANDIGARH_SHIMLA_GUIDE, prepareHimachalRouteContent } from "../../lib/himachalRouteGuides";
import {
  CHANDIGARH_HIMACHAL_TOUR, LADAKH_ENQUIRY, LADAKH_SEASONS, MANALI_DELHI_TOUR, MANALI_HUB, SISSU_DISTANCE as SISSU_DISTANCE_GUIDE,
  SISSU_ITINERARY as SISSU_ITINERARY_GUIDE, SISSU_TOUR, SOLANG_GUIDE, SPITI_GUIDE,
  SPITI_HUB, SPITI_TOUR, ZANSKAR_ENQUIRY, ZANSKAR_GUIDE, blogHref, tourHref,
} from "../../lib/destinationGrowth";

import {
  SITE,
  getFreshData,
  generateArticleSchema,
  generateOrganizationSchema,
  generateFAQSchema,
} from "../../data";

const planningGuides = {
  [CHANDIGARH_MANALI_GUIDE]: { hub: MANALI_HUB, place: "Manali", tour: CHANDIGARH_HIMACHAL_TOUR, tourLabel: "Private Shimla, Kasol and Manali itinerary from Chandigarh" },
  [SISSU_DISTANCE_GUIDE]: { hub: MANALI_HUB, place: "Manali & Sissu", tour: SISSU_TOUR, tourLabel: "Manali, Solang and Sissu itinerary" },
  [SOLANG_GUIDE]: { hub: MANALI_HUB, place: "Manali", tour: SISSU_TOUR, tourLabel: "Manali itinerary with Solang and Sissu" },
  "manali-tour-package-from-delhi-volvo-itinerary": { hub: MANALI_HUB, hubLabel: "Compare Manali tour packages and prices", place: "Manali", tour: MANALI_DELHI_TOUR, tourLabel: "Six-day Manali and Kasol group tour from Delhi" },
  [SPITI_GUIDE]: { hub: SPITI_HUB, place: "Spiti Valley", tour: SPITI_TOUR, tourLabel: "Spiti full-circuit package" },
  "spiti-valley-trip-planning-guide-best-time-cost-permits": { hub: SPITI_HUB, place: "Spiti Valley" },
  "spiti-valley-full-circuit-itinerary-9-days": { hub: SPITI_HUB, place: "Spiti Valley", tour: SPITI_TOUR, tourLabel: "9-day Spiti full-circuit package from Delhi" },
};
const manaliCoupleGuides = new Set([
  SISSU_DISTANCE_GUIDE,
  SISSU_ITINERARY_GUIDE,
  SOLANG_GUIDE,
  "manali-honeymoon-package-romantic-itinerary-for-couples-2026",
  "manali-tour-package-for-couples",
]);

const enquiryGuides = {
  [LADAKH_SEASONS]: "Ladakh",
  [ZANSKAR_GUIDE]: "Zanskar Valley",
  "leh-ladakh-tour-packages-itinerary-guide": "Ladakh",
  "best-time-ladakh-road-trip": "Ladakh",
};

const HADIMBA_VISITOR_GUIDE = "hadimba-devi-temple-manali-history-timings-and-visitor-guide";

const guideMetadata = {
  [CHANDIGARH_SHIMLA_GUIDE]: {
    title: "Chandigarh to Shimla Distance: 120 km, Bus & Train",
    heading: "Chandigarh to Shimla Distance and Travel Time",
    description: "Chandigarh to Shimla is about 120 km. Compare a 3½-hour drive, a 4-hour direct bus and the toy train via Kalka. See the route and what to check before booking.",
    question: "How long does Chandigarh to Shimla take?",
    answer: "Shimla District lists Chandigarh at 119 km by road. Its planning estimates are about 3½ hours by car and 4 hours by bus. For the toy train, travel to Kalka first and allow about 6 hours from Kalka to Shimla.",
    sources: [{ href: "https://hpshimla.nic.in/how-to-reach/", label: "Shimla District distance and travel estimates" }],
  },
  [CHANDIGARH_MANALI_GUIDE]: {
    title: "Chandigarh to Manali Distance: 300–310 km by Road",
    heading: "Chandigarh to Manali Distance and Route",
    description: "Chandigarh to Manali is about 300–310 km via Kiratpur, Mandi and Kullu. See the driving route, how much time to allow and what to check before booking a bus.",
    question: "How far is Manali from Chandigarh?",
    answer: "Allow for about 300–310 km by road via Kiratpur, Bilaspur, Mandi and Kullu. Himachal Tourism lists 300 km. Plan a full day for the drive and allow extra time for weekend traffic, roadworks or bad weather.",
    sources: [{ href: "https://himachaltourism.gov.in/destination/manali/", label: "Himachal Tourism road distances and transport" }],
  },
  [SISSU_DISTANCE_GUIDE]: {
    title: "Manali to Sissu Distance and Drive Time via the Atal Tunnel",
    heading: "Manali to Sissu Distance and Drive Time",
    description: "Sissu is about 40 km from Manali via the Atal Tunnel. Allow about 1–2 hours each way and check road access before setting out.",
    question: "How far is Sissu from Manali?",
    answer: "Sissu is about 40 km by road from Manali via the Atal Tunnel. Allow about 1–2 hours each way when the road is open. Your starting point, traffic and weather can change the drive time.",
    sources: [
      { href: "https://hpforest.gov.in/storage/files/1/pdf/Revised%20Master%20Plan%20Report%2017.09.2024.pdf#page=508", label: "Himachal Pradesh ecotourism report" },
      { href: "https://hplahaulspiti.nic.in/road-status/", label: "District road status" },
    ],
  },
  [HADIMBA_VISITOR_GUIDE]: {
    title: "Hadimba Temple Timings in Manali | Visitor Guide",
    heading: "Hadimba Temple Timings and Visitor Guide",
    description: "India’s Ministry of Tourism lists Hadimba (Hidimba) Temple in Manali as open from 8 am to 6 pm. Find the Dhungri location and plan your visit.",
    question: "What are the Hadimba Temple opening hours?",
    answer: "India’s Ministry of Tourism lists Hadimba (Hidimba) Temple in Manali as open from 8 am to 6 pm. The temple is in Dhungri. Check locally if you are visiting during a festival or special event.",
    sources: [
      { href: "https://www.incredibleindia.gov.in/en/himachal-pradesh/manali/hidimba-temple", label: "Incredible India’s temple information" },
    ],
  },
};

export default function BlogDetailPage({ blog, relatedBlogs, relatedTours = [], perks = [], tiles = [], reviews = [], hasPlanningTour = false, hasCoupleTour = false, site: freshSite }) {
  const dynamicSite = freshSite?.whatsapp ? freshSite : (SITE || { name: "Humsafar Community", whatsapp: "916268496389" });
  const router = useRouter();

  if (router.isFallback) {
    return <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>Loading...</div>;
  }
  if (!blog) return null;

  const metadata = guideMetadata[blog.slug];
  const guideHeading = metadata?.heading || blog.title;
  const schemas = [
    generateOrganizationSchema(dynamicSite),
    generateArticleSchema({
      ...blog,
      seoTitle: metadata?.heading || blog.seoTitle,
      seoDesc: metadata?.description || blog.seoDesc,
    }, dynamicSite),
    ...(blog.faqs?.length > 0 ? [generateFAQSchema(blog.faqs, dynamicSite)] : []),
  ];

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Travel Blog", path: "/blog" },
    { name: guideHeading, path: `/blog/${blog.slug}` },
  ];

  const enquiryPlace = enquiryGuides[blog.slug];
  const planner = planningGuides[blog.slug];
  const isSissuItinerary = blog.slug === SISSU_ITINERARY_GUIDE;
  const isSissuGuide = isSissuItinerary || blog.slug === SISSU_DISTANCE_GUIDE;
  const place = enquiryPlace || guidePlace(blog);
  const content = prepareHimachalRouteContent(blog.slug, blog.content || []);
  const headings = guideHeadings(content, 4);
  const jump = guideHeadings(content, 8);
  const h2s = content.map((b, i) => (b && b.type === "h2" ? i : -1)).filter((i) => i >= 0);
  // Trip card lands before the 3rd section (or ~40% in); a WhatsApp nudge before the 5th (or ~75% in).
  const tripAt = h2s.length >= 3 ? h2s[2] : content.length >= 6 ? Math.floor(content.length * 0.4) : -1;
  let askAt = h2s.length >= 5 ? h2s[4] : content.length >= 10 ? Math.floor(content.length * 0.75) : -1;
  if (askAt === tripAt) askAt = -1;
  const intro = metadata?.answer || blog.directAnswer || blog.excerpt;
  const enquiryMessage = enquiryPlace
    ? `Hi Humsafar! I’d like help planning a ${enquiryPlace} trip. My travel month is __, starting city is __, and group size is __.`
    : isSissuGuide
    ? "Hi Humsafar! I read your Manali and Sissu guide and would like to compare Manali packages.\nTravel month: __\nTravellers: __"
    : planner?.hub === SPITI_HUB
    ? "Hi Humsafar! I’d like help choosing a Spiti Valley package.\nTravel month: __\nTravellers: __\nRoute (full, short, winter or undecided): __"
    : place ? `Hi Humsafar! I read your ${place} guide and want to plan a trip.` : `Hi Humsafar! I read your blog about ${blog.title} and want to book a trip.`;
  const waLink = buildWhatsAppLink(dynamicSite, enquiryMessage, blogHref(blog.slug));
  const trip = relatedTours[0];
  const moreTrips = relatedTours.slice(1);
  const pkgHref = blog.slug === ZANSKAR_GUIDE
    ? ZANSKAR_ENQUIRY
    : enquiryPlace ? LADAKH_ENQUIRY : isSissuGuide ? MANALI_HUB : planner?.hub || packagesHref(place);
  // Distinguish informational Manali cost/itinerary guides from the actual bookable
  // package collection. GSC shows these older guides earning package-related
  // impressions; a direct contextual link helps both readers and crawlers.
  const isManaliPackagePlanningGuide = [
    "manali-tour-package",
    "manali-tour-package-2026-complete-cost-itinerary-and-booking-guide",
    "manali-trip-cost",
  ].includes(blog.slug);
  // Related articles with overlapping search intent: link readers to the fuller
  // topical guide without changing canonicals or redirecting unreviewed CMS content.
  const companionGuide = {
    [SISSU_DISTANCE_GUIDE]: {
      href: `/blog/${SISSU_ITINERARY_GUIDE}`,
      label: "Atal Tunnel and Sissu day-trip itinerary",
      note: "Planning a full day out? See which stops to make, how to get around and what to leave time for."
    },
    [SISSU_ITINERARY_GUIDE]: {
      href: `/blog/${SISSU_DISTANCE_GUIDE}`,
      label: "Manali to Sissu distance and drive time",
      note: "Check driving distance, route and travel time before you choose your stops."
    },
    "hidimba-temple-manali-history-timings-and-visiting-tips": {
      href: blogHref(HADIMBA_VISITOR_GUIDE),
      label: "Hadimba Temple history and visitor guide",
      note: "Read the companion guide for temple history, visitor tips and practical planning."
    },
    "manali-in-winter-2026-snow-temperature-and-complete-packing-guide": {
      href: "/blog/manali-in-winter-dec-feb-snow-temperature-and-what-to-pack",
      label: "Manali winter travel and packing guide",
      note: "For a winter planning overview covering December to February, see our seasonal guide."
    }
  }[blog.slug];
  const travellers = figure(dynamicSite.totalTravelers);
  const rating = figure(dynamicSite.ratingValue, true);
  const stats = [
    travellers && { icon: "people", text: `${travellers} Happy Travellers` },
    { icon: "shield", text: "Safe & Reliable Trips" },
    rating && { icon: "star", text: `${rating}/5 Customer Rating` },
    { icon: "plane", text: "Pan India Operations" },
  ].filter(Boolean);
  const hasReviews = reviews.some((r) => r && r.text);
  const hasFaqs = blog.faqs?.length > 0;
  const published = blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "UTC" }) : "";

  const renderBlock = (block, i) => {
    switch (block.type) {
      case "h2":
        return <h2 key={i} id={slugify(block.text) || undefined}>{block.text}</h2>;
      case "h3":
        return <h3 key={i}>{block.text}</h3>;
      case "para":
        return <RichBlocks key={i} text={block.text} />;
      case "quote":
        return <blockquote key={i}>{block.text}</blockquote>;
      case "hr":
        return <hr key={i} />;
      case "list":
        return (
          <ul key={i}>
            {(block.items || []).map((item, j) => <li key={j}>{inline(item, `l${i}${j}`)}</li>)}
          </ul>
        );
      case "img":
        return block.url ? (
          <figure key={i}>
            <div className="bg-fig"><Image src={block.url} alt={block.caption || blog.title} fill sizes="(max-width: 820px) 100vw, 820px" /></div>
            {block.caption && <figcaption>{block.caption}</figcaption>}
          </figure>
        ) : null;
      default:
        return null;
    }
  };

  return (
    <>
      <SEOHead
        title={metadata?.title || blog.seoTitle || blog.title}
        description={metadata?.description || blog.seoDesc || blog.excerpt}
        keywords={blog.keywords}
        image={blog.coverImage}
        imageAlt={blog.coverImageAlt}
        url={`/blog/${blog.slug}`}
        type="article"
        publishedAt={blog.publishedAt}
        updatedAt={blog.updatedAt}
        author={blog.author}
        schemas={schemas}
        breadcrumbs={breadcrumbs}
        site={dynamicSite}
      />

      <Navbar site={dynamicSite} isSolid={true} />
      <ReadProgress targetId="guide" slug={blog.slug} />

      <main className="blog-guide">
        {/* ---------- Hero ---------- */}
        <header className={"bg-hero" + (blog.coverImage ? "" : " bg-hero--empty")}>
          {blog.coverImage && <Image src={blog.coverImage} alt={blog.coverImageAlt || blog.title} fill priority sizes="100vw" className="bg-hero__img" />}
          <div className="bg-hero__shade" />
          <div className="bg-hero__in">
            <span className="bg-pill"><GIcon name="pin" size={15} stroke={2} />{blog.category || "Travel Guide"}</span>
            <h1 className="speakable">{guideHeading}</h1>
            <div className="bg-meta">
              {blog.readTime && <span><GIcon name="clock" size={16} />{blog.readTime} min read</span>}
              {blog.author && <span><GIcon name="user" size={16} />{blog.author}</span>}
              {published && <span><GIcon name="calendar" size={16} /><time dateTime={blog.publishedAt}>{published}</time></span>}
            </div>
            <p className="bg-tag">Plan Better. Travel Happier.<Swoosh width={170} /></p>
          </div>
        </header>

        {/* ---------- Intro, photo tiles, things to do + "why Humsafar" card ---------- */}
        <div className="bg-wrap">
          {blog.coverImageCredit && (
            <p style={{ color: "#475569", fontSize: 13, marginTop: 12 }}>
              Cover photo by <a href={blog.coverImageCredit.source}>{blog.coverImageCredit.author}</a> ·{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and cropped for display
            </p>
          )}
          {isSissuItinerary && (
            <section aria-labelledby="sissu-itinerary-summary" style={{ background: "#fff", border: "1px solid #cbd5e1", padding: "18px 22px", borderRadius: 16, margin: "16px 0 22px" }}>
              <h2 id="sissu-itinerary-summary" style={{ color: "#0f172a", fontSize: 21, margin: "0 0 8px" }}>Check the road before leaving Manali</h2>
              <p style={{ color: "#334155", lineHeight: 1.7, margin: 0 }}>
                Check the <a href="https://hplahaulspiti.nic.in/road-status/">district road status</a> and{" "}
                <a href="https://mausam.imd.gov.in/shimla/">IMD weather forecast</a>, then confirm both
                directions with your driver or transport operator. If the road is restricted, check
                whether Solang Valley is reachable or plan a day in Manali.
              </p>
            </section>
          )}
          {isSissuGuide && (
            <aside aria-labelledby="sissu-trip-options" style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", padding: "18px 22px", borderRadius: 16, margin: "16px 0 24px" }}>
              <h2 id="sissu-trip-options" style={{ color: "#064e3b", fontSize: 21, marginBottom: 7 }}>Planning a Manali trip with Sissu?</h2>
              <p style={{ margin: "0 0 12px", lineHeight: 1.6, color: "#334155" }}>
                Compare Manali group trips by price, departure dates and Delhi pickup. Check which trips include Sissu when roads are open.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Link href={MANALI_HUB} className="bg-btn" onClick={() => track("manali_package_hub_click", { event_label: "sissu_guide_intro", guide_slug: blog.slug })}>
                  Compare Manali packages
                </Link>
                {hasPlanningTour && (
                  <Link href={tourHref(SISSU_TOUR)} className="bg-btn" onClick={() => track("view_book_click", { event_label: "sissu_guide_intro", guide_slug: blog.slug })}>
                    View the Delhi group trip with Sissu
                  </Link>
                )}
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="bg-btn bg-btn--wa" onClick={() => track("whatsapp_click", { event_label: `blog_strip_${blog.slug}`, guide_slug: blog.slug, cta_placement: "guide_intro" })}>
                  <WhatsAppLogo size={24} />Ask on WhatsApp
                </a>
              </div>
            </aside>
          )}
          {isManaliPackagePlanningGuide && (
            <aside aria-label="Compare available Manali tour packages" style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", padding: "18px 22px", borderRadius: 16, margin: "16px 0 24px" }}>
              <h2 style={{ color: "#064e3b", fontSize: 21, marginBottom: 7 }}>Looking to book a Manali tour package?</h2>
              <p style={{ margin: "0 0 12px", lineHeight: 1.6, color: "#334155" }}>
                This article explains trip planning, costs and itineraries. To compare
                packages you can actually enquire about, see our current Manali
                group-trip listings, available departure options, prices and inclusions.
                Confirm the exact departure and final quote before booking.
              </p>
              <Link href="/manali-tour-packages" onClick={() => track("manali_package_hub_click", { event_label: "manali_cost_guide_intro" })} style={{ color: "#065f46", fontWeight: 800, textDecoration: "underline", textUnderlineOffset: 3 }}>
                Compare Manali tour packages and itineraries →
              </Link>
            </aside>
          )}
          {companionGuide && (
            <aside aria-label="Related in-depth travel guide" style={{ background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: 14, padding: "16px 20px", marginBottom: 20 }}>
              <p style={{ margin: "0 0 8px", color: "#334155", lineHeight: 1.6 }}>{companionGuide.note}</p>
              <Link href={companionGuide.href} style={{ color: "#065f46", textDecoration: "underline", textUnderlineOffset: 3, fontWeight: 700 }}>{companionGuide.label} →</Link>
            </aside>
          )}
          {planner && !isSissuGuide && (
            <aside aria-label={`Plan a trip to ${planner.place}`} className="bg-intro" style={{ marginBottom: 20 }}>
              <p>
                {planner.tour && hasPlanningTour && <><Link href={tourHref(planner.tour)}>{planner.tourLabel}</Link>{" · "}</>}
                <Link href={planner.hub}>{planner.hubLabel || `Compare ${planner.place} packages`}</Link>
                {planner.hub === SPITI_HUB && <>{" · "}<a href="https://hplahaulspiti.nic.in/road-status/">Check current Spiti road notices</a></>}
              </p>
            </aside>
          )}
          {enquiryPlace && (
            <aside aria-label={`Plan a trip to ${enquiryPlace}`} className="bg-intro" style={{ marginBottom: 20 }}>
              <p>
                <Link href={pkgHref}>Enquire about a {enquiryPlace} itinerary</Link>
                {blog.slug !== LADAKH_SEASONS && <>{" · "}<Link href={blogHref(LADAKH_SEASONS)}>Best time to visit Ladakh</Link></>}
                {blog.slug !== ZANSKAR_GUIDE && <>{" · "}<Link href={blogHref(ZANSKAR_GUIDE)}>Zanskar Valley travel guide</Link></>}
              </p>
            </aside>
          )}
          {hasCoupleTour && (
            <p style={{ color: "#334155", lineHeight: 1.65, margin: "0 0 20px" }}>
              Travelling as a couple? See our <Link href={MANALI_COUPLE_PATH} style={{ color: "#065f46", fontWeight: 700, textDecoration: "underline" }}>7-day Manali honeymoon package for two</Link>{" "}
              and confirm your travel dates before booking.
            </p>
          )}
          {!enquiryPlace && !isSissuGuide && <TripCta variant="strip" trip={trip} place={place} site={dynamicSite} slug={blog.slug} fallbackHref={pkgHref} />}
          <div className="bg-top">
            <div>
              {intro && (
                <section className="bg-intro">
                  <h2 className="bg-h2">{metadata?.question || (place ? `Discover the Magic of ${place}` : "Discover the Magic")}</h2>
                  <p className="speakable">{intro}</p>
                  {metadata?.sources && (
                    <ul>
                      {metadata.sources.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
                    </ul>
                  )}
                  {blog.slug === HADIMBA_VISITOR_GUIDE && (
                    <p>Planning more sightseeing? <Link href={MANALI_HUB}>Compare Manali tour packages and day plans</Link>.</p>
                  )}
                </section>
              )}

              {jump.length >= 2 && (
                <nav className="bg-jump" aria-label="Jump to a section">
                  {jump.map((h) => <a key={h.id} href={`#${h.id}`}>{h.text}</a>)}
                </nav>
              )}

              {tiles.length >= 2 && (
                <ul className="bg-tiles" aria-label="Places in this guide">
                  {tiles.map((t, i) => (
                    <li key={i} className="bg-tile">
                      <Image src={t.src} alt={t.label || blog.title} fill sizes="(max-width: 700px) 50vw, 200px" />
                      {t.label && <span><GIcon name="pin" size={14} stroke={2} />{t.label}</span>}
                    </li>
                  ))}
                </ul>
              )}

              {headings.length >= 2 && (
                <section className="bg-todo" aria-label="What's in this guide">
                  <h2 className="bg-h2">{isThingsToDo(blog) && place ? `Top Things to Do in ${place}` : "Inside This Guide"}</h2>
                  <div className="bg-todo__grid">
                    <ul>
                      {headings.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`}><GIcon name={iconFor(h.text)} size={22} stroke={1.5} />{h.text}</a>
                        </li>
                      ))}
                    </ul>
                    <span className="bg-vline" aria-hidden="true" />
                    <div className="bg-todo__side">
                      <p>Everything you need to plan it, from timings and costs to handy tips, is in the full guide below.</p>
                      <a href="#guide" className="bg-btn bg-btn--ghost">Read More Travel Tips <GIcon name="arrow" size={15} stroke={2.2} /></a>
                    </div>
                  </div>
                  <svg className="bg-plane" width="96" height="150" viewBox="0 0 96 150" fill="none" aria-hidden="true" focusable="false">
                    <path d="M14 148C-6 108 40 84 56 46" stroke="#1d2b44" strokeWidth="1.6" strokeDasharray="4 6" strokeLinecap="round" />
                    <path d="M92 8L56 24l14 6 6 14L92 8zM70 30L92 8" stroke="#1d2b44" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
                  </svg>
                </section>
              )}
            </div>

            <aside className="bg-why" aria-label="Why travel with Humsafar">
              <svg className="bg-why__peak" width="84" height="44" viewBox="0 0 84 44" fill="none" aria-hidden="true" focusable="false">
                <path d="M2 42L26 12l10 12 8-10 16 20 8-9 12 17H2z" stroke="#1d2b44" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M26 12l-6 8 6-2 5 5M44 14l-5 7 5-2 4 4" stroke="#1d2b44" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
              <h2 className="bg-why__title">Why Travel with Humsafar?</h2>
              <ul>
                {["Community Trips & Great Vibes", "Trusted & Safe Travel", "Explore More, Together"].map((t) => (
                  <li key={t}><span className="bg-check"><GIcon name="check" size={13} stroke={3} /></span>{t}</li>
                ))}
              </ul>
              <p className="bg-why__script">{place ? `Ready for ${place}?` : "Ready to go?"}</p>
              <p>Let&apos;s turn your travel dreams into memories!</p>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="bg-btn" onClick={() => track("whatsapp_click", { event_label: `blog_why_${blog.slug}` })}><WhatsAppLogo size={24} />Chat on WhatsApp <GIcon name="arrow" size={15} stroke={2.2} /></a>
            </aside>
          </div>

          {/* ---------- The full guide ---------- */}
          <article id="guide" className="bg-article" itemScope itemType="https://schema.org/BlogPosting">
            <meta itemProp="headline" content={guideHeading} />
            <meta itemProp="datePublished" content={blog.publishedAt || ""} />
            <meta itemProp="dateModified" content={blog.updatedAt || blog.publishedAt || ""} />
            <span itemProp="author" itemScope itemType="https://schema.org/Organization" hidden><meta itemProp="name" content={blog.author || "Humsafar Community"} /></span>
            {(Array.isArray(blog.tags) ? blog.tags : []).length > 0 && (
              <div className="bg-tags">
                {blog.tags.map((tag) => <span key={tag} itemProp="keywords">#{tag}</span>)}
              </div>
            )}
            <div className="bg-body" itemProp="articleBody">
              {content.map((block, i) => (
                <Fragment key={i}>
                  {!enquiryPlace && i === tripAt && <TripCta variant="card" trip={trip} place={place} site={dynamicSite} slug={blog.slug} fallbackHref={pkgHref} />}
                  {i === askAt && <AskCta place={place} site={dynamicSite} slug={blog.slug} />}
                  {renderBlock(block, i)}
                </Fragment>
              ))}
            </div>
          </article>

          {/* ---------- Featured trip ---------- */}
          {trip && (
            <section aria-label="Trip from this guide" className="bg-trip">
              <div className="bg-trip__img">
                {trip.img && <Image src={trip.img} alt={trip.title} fill sizes="(max-width: 900px) 100vw, 380px" />}
              </div>
              <div className="bg-trip__copy">
                <p className="bg-trip__script" aria-hidden="true">Travel Together.<br />Explore More.</p>
                <span className="bg-pill bg-pill--sm"><GIcon name="star" size={12} />Featured Trip</span>
                <h3>{trip.title}</h3>
                <p>{trip.seoDesc || `Explore ${trip.location || trip.title} with a Humsafar group trip.`}</p>
                {perks.length > 0 && (
                  <ul className="bg-perks">
                    {perks.map((p) => <li key={p.label}><GIcon name={p.icon} size={22} stroke={1.6} />{p.label}</li>)}
                  </ul>
                )}
                <div className="bg-trip__foot">
                  <span className="bg-trip__facts">
                    {trip.duration}
                    {trip.duration && (trip.slug === MANALI_COUPLE_SLUG || trip.price > 0) ? " · " : ""}
                    {trip.slug === MANALI_COUPLE_SLUG
                      ? <><strong>{MANALI_COUPLE_PRICE}</strong> for two</>
                      : trip.price > 0 && <>From <strong>₹{Number(trip.price).toLocaleString("en-IN")}</strong> / person</>}
                  </span>
                  <Link href={`/packages/${trip.slug}`} className="bg-btn" onClick={() => track("view_book_click", { event_label: `blog_featured_${blog.slug}` })}>{place ? `Explore ${place} Package` : "Explore Package"} <GIcon name="arrow" size={15} stroke={2.2} /></Link>
                </div>
              </div>
            </section>
          )}

          {moreTrips.length > 0 && (
            <section aria-label="More trips" className="bg-more">
              <h2 className="bg-sec-h">More trips you may like</h2>
              <div className="bg-more__grid">
                {moreTrips.map((t) => <TourCard key={t._id || t.slug} tour={t} site={dynamicSite} />)}
              </div>
            </section>
          )}

          {/* ---------- Stats strip ---------- */}
          <ul className="bg-stats" aria-label="Humsafar Community in numbers">
            {stats.map((s) => <li key={s.text}><GIcon name={s.icon} size={22} stroke={1.6} />{s.text}</li>)}
          </ul>

          {/* ---------- Reviews + FAQ ---------- */}
          {(hasReviews || hasFaqs) && (
            <div className={"bg-two" + (hasReviews && hasFaqs ? "" : " bg-two--one")}>
              {hasReviews && (
                <section aria-label="Traveller reviews">
                  <h2 className="bg-sec-h">What Travellers Say</h2>
                  <Testimonials reviews={reviews} />
                </section>
              )}
              {hasFaqs && (
                <section aria-label="Frequently asked questions">
                  <h2 className="bg-sec-h">Frequently Asked Questions</h2>
                  <Faq faqs={blog.faqs} />
                </section>
              )}
            </div>
          )}
        </div>

        {/* ---------- Closing call to action ---------- */}
        <section className="bg-cta" aria-label={enquiryPlace ? "Enquire about your trip" : "Book your trip"}>
          {blog.coverImage && <Image src={blog.coverImage} alt="" fill sizes="100vw" className="bg-cta__img" />}
          <div className="bg-cta__in">
            <h2>{place ? `Ready to Explore ${place}?` : "Ready for Your Adventure?"}</h2>
            <p>{enquiryPlace ? "Share your travel month, starting city and group size so we can discuss a suitable itinerary." : "Book your trip today and be a part of the Humsafar Community!"}</p>
            <div className="bg-cta__btns">
              <Link href={pkgHref} className="bg-btn" onClick={() => track(enquiryPlace ? "enquiry_intent" : "view_book_click", { event_label: `blog_closing_${blog.slug}` })}>{enquiryPlace ? "Enquire about an itinerary" : place ? `View ${place} Packages` : "View Packages"} <GIcon name="arrow" size={15} stroke={2.2} /></Link>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="bg-btn bg-btn--wa" onClick={() => track("whatsapp_click", { event_label: `blog_closing_${blog.slug}` })}><WhatsAppLogo size={24} />Chat on WhatsApp</a>
            </div>
            <p className="bg-cta__script" aria-hidden="true">Travel with Humsafar<br />Where journeys turn<br />into memories.</p>
          </div>
        </section>

        {/* ---------- Related articles ---------- */}
        {relatedBlogs?.length > 0 && (
          <section className="bg-related" aria-label="Related articles">
            <div className="bg-wrap">
              <h2 className="bg-sec-h">Related Articles</h2>
              <div className="bg-related__grid">
                {relatedBlogs.map((rb) => (
                  <Link key={rb.id || rb._id || rb.slug} href={`/blog/${rb.slug}`} className="bg-related__card">
                    {rb.coverImage && <div className="bg-related__img"><Image src={rb.coverImage} alt={rb.title} fill sizes="(max-width: 768px) 100vw, 260px" /></div>}
                    <div className="bg-related__txt">
                      <span>{rb.category}</span>
                      <h3>{rb.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <MobileCtaBar site={dynamicSite} message={enquiryMessage} source={`Blog: ${blog.slug}`} />
      <Footer dynamicSite={dynamicSite} />
    </>
  );
}

export async function getStaticPaths() {
  const data = await getFreshData();
  const paths = data.BLOGS
    .filter((blog) => blog && typeof blog.slug === 'string')
    .map((blog) => ({
      params: { slug: blog.slug },
    }));
  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  const data = await getFreshData();
  const blog = data.BLOGS.find((b) => b.slug === params.slug);
  if (!blog) return { notFound: true };

  const relatedBlogs = data.BLOGS.filter(
    (b) => b.slug !== blog.slug && b.category === blog.category
  ).slice(0, 3);

  const enquiryPlace = enquiryGuides[blog.slug];
  const place = enquiryPlace || guidePlace(blog);
  const tours = data.TOURS || [];
  const planningTourSlug = planningGuides[blog.slug]?.tour || (blog.slug === SISSU_ITINERARY_GUIDE && SISSU_TOUR);
  const planningTour = planningTourSlug && tours.find((tour) => tour.slug === planningTourSlug);
  const tripSelection = planningTour && !blog.relatedTourSlugs?.length
    ? { ...blog, relatedTourSlugs: [planningTour.slug] }
    : blog;
  const honeymoonTour = blog.slug === "manali-honeymoon-package-romantic-itinerary-for-couples-2026"
    && tours.find((tour) => tour.slug === MANALI_COUPLE_SLUG);
  const featuredSelection = honeymoonTour
    ? { ...tripSelection, relatedTourSlugs: [honeymoonTour.slug, ...(tripSelection.relatedTourSlugs || []).filter((slug) => slug !== honeymoonTour.slug)] }
    : tripSelection;
  const relatedFull = enquiryPlace ? [] : toursForBlog(featuredSelection, tours, 3);

  return {
    props: {
      blog,
      relatedBlogs,
      relatedTours: relatedFull.map(slimTour),
      hasPlanningTour: Boolean(planningTour),
      hasCoupleTour: manaliCoupleGuides.has(blog.slug) && tours.some((tour) => tour.slug === MANALI_COUPLE_SLUG),
      perks: relatedFull[0] ? tourPerks(relatedFull[0]) : [],
      tiles: enquiryPlace ? [] : guideTiles(blog, tours, place),
      reviews: JSON.parse(JSON.stringify(data.REVIEWS || [])),
      site: data.SITE,
    },
    revalidate: 60,
  };
}
