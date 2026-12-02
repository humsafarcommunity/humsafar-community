import Link from "next/link";
import { useRouter } from "next/router";
import SEOHead from "../../components/SEOHead";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import LeadForm from "../../components/LeadForm";
import MobileCtaBar from "../../components/MobileCtaBar";
import { getFreshData, SITE } from "../../data";
import { LADAKH_HUB, LADAKH_SEASONS, ZANSKAR_GUIDE, blogHref } from "../../lib/destinationGrowth";
import { track, waLink } from "../../lib/whatsapp";

const section = { maxWidth: 1000, margin: "0 auto", padding: "0 20px" };
const body = { maxWidth: 740, fontSize: 17, lineHeight: 1.75, color: "#334155" };
const link = { color: "#065f46", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 };
const button = { display: "inline-flex", alignItems: "center", minHeight: 48, padding: "0 22px", borderRadius: 999, fontWeight: 700, textDecoration: "none" };

export default function LadakhPackagesPage({ site: freshSite }) {
  const { query } = useRouter();
  const site = freshSite?.whatsapp ? freshSite : SITE;
  const planningPlace = query.destination === "zanskar" ? "Zanskar Valley" : "Ladakh";
  const message = `Hi Humsafar! I’d like help planning a ${planningPlace} trip. My travel month is __, starting city is __, and group size is __.`;

  return (
    <>
      <SEOHead
        title="Ladakh Tour Packages | Plan a First Trip"
        description="Plan a first Ladakh trip around Leh, Nubra Valley and Pangong Lake. Compare seasonal options and enquire about itineraries, pickup and availability."
        url={LADAKH_HUB}
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Tour Packages", path: "/packages" }, { name: "Ladakh Tour Packages", path: LADAKH_HUB }]}
        site={site}
      />
      <Navbar site={site} isSolid={true} />
      <main style={{ background: "#f8fafc", paddingBottom: 64 }}>
        <header style={{ background: "#064e3b", color: "#fff", padding: "120px 0 56px", borderRadius: "0 0 32px 32px" }}>
          <div style={section}>
            <h1 style={{ color: "#fff", fontSize: "clamp(30px, 7vw, 52px)", marginBottom: 16 }}>Ladakh Tour Packages and Trip Planning</h1>
            <p style={{ ...body, color: "#f0fdf4", marginBottom: 24 }}>
              Planning your first Ladakh trip? Start with how you’ll reach Leh and how much time you can spend there
              before heading to Nubra Valley or Pangong Lake. Tell us your travel month, starting city and group size.
              We’ll help you ask the right questions about the route and check what is available for your dates.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href="#enquire" style={{ ...button, background: "#fff", color: "#064e3b" }}>Request a Ladakh itinerary</a>
              <a href={waLink(site, message, LADAKH_HUB)} target="_blank" rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { event_label: LADAKH_HUB })}
                style={{ ...button, background: "#047857", color: "#fff" }}>Enquire on WhatsApp</a>
            </div>
          </div>
        </header>

        <section style={{ ...section, paddingTop: 42 }}>
          <h2 style={{ marginBottom: 14 }}>A flexible seven-day route for a first trip</h2>
          <p style={body}>
            Use this example to decide which stops fit your time. Ask for a current quote and availability before booking.
          </p>
          <ol style={{ ...body, paddingLeft: 24, marginTop: 14 }}>
            <li><strong>Days 1–2 · Arrive in Leh and acclimatize.</strong> Follow the district’s guidance to allow at least 48 hours after arrival before travelling to higher areas.</li>
            <li><strong>Day 3 · Plan an easy day around Leh.</strong> Keep this day flexible and confirm road access and permits for the rest of the route.</li>
            <li><strong>Days 4–5 · Consider Nubra Valley.</strong> Travel only once acclimatized and when your route is open. Confirm overnight arrangements and return transport.</li>
            <li><strong>Day 6 · Choose Pangong or a buffer day.</strong> Check current access before deciding and drop the stop if it makes your return too tight.</li>
            <li><strong>Day 7 · Depart from Leh.</strong> Allow time before your return flight or onward road journey.</li>
          </ol>
          <p style={{ ...body, marginTop: 16 }}>
            Check the <a href="https://leh.nic.in/48-hours-acclimatization-for-tourists-arriving-in-leh/" style={link}>District Leh acclimatization guidance</a>
            {" "}and <a href="https://tourism.ladakh.gov.in/advisory" style={link}>Ladakh Tourism’s travel advisory</a> before you set out.
          </p>
        </section>

        <section style={{ ...section, paddingTop: 36 }}>
          <h2 style={{ marginBottom: 14 }}>Choose your season and route</h2>
          <ul style={{ ...body, paddingLeft: 24 }}>
            <li><Link href={blogHref(LADAKH_SEASONS)} style={link}>Best time to visit Ladakh</Link> for a first trip.</li>
            <li><Link href={blogHref(ZANSKAR_GUIDE)} style={link}>Zanskar Valley travel guide</Link> for Padum, Karsha, Sani and the conditional Kargil approach.</li>
            <li><Link href="/blog/leh-ladakh-tour-packages-itinerary-guide" style={link}>How to choose a Leh–Ladakh itinerary</Link> that fits your group.</li>
          </ul>
        </section>

        <section id="enquire" style={{ ...section, maxWidth: 760, paddingTop: 40, scrollMarginTop: 90 }}>
          <h2 style={{ marginBottom: 14 }}>Enquire about a Ladakh or Zanskar trip</h2>
          <LeadForm site={site} source={LADAKH_HUB} trip={`${planningPlace} itinerary`}
            title={`Tell us about your ${planningPlace} trip`}
            intro="Share your travel month, starting city and group size. We’ll respond with options for your dates." />
        </section>
      </main>
      <MobileCtaBar site={site} message={message} source={LADAKH_HUB} />
      <Footer dynamicSite={site} />
    </>
  );
}

export async function getStaticProps() {
  const { SITE: site } = await getFreshData();
  return { props: { site }, revalidate: 60 };
}
