import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import SEOHead from "../../components/SEOHead";
import TourCard from "../../components/TourCard";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getFreshData, SITE } from "../../data";
import Link from "next/link";

const packageOrigin = "https://www.humsafarcommunity.com";

const destinationGuides = [
  { href: "/manali-tour-packages", label: "Manali tour packages" },
  { href: "/spiti-tour-packages", label: "Spiti Valley tour packages" },
  { href: "/ladakh-tour-packages", label: "Plan a Ladakh trip" },
  { href: "/kasol-tour-packages", label: "Kasol tour packages" },
  { href: "/jibhi-tour-packages", label: "Jibhi and Tirthan Valley packages" },
];

export default function PackagesPage({ tours, site: freshSite, seo: seoData }) {
  const dynamicSite = freshSite || SITE || { name: "Humsafar Community", socials: {} };
  const router = useRouter();
  const [selectedRegion, setSelectedRegion] = useState("all");
  useEffect(() => {
    const r = router.query?.region;
    if (router.isReady && typeof r === "string" && ["himachal", "uttarakhand", "rajasthan", "international", "other"].includes(r)) {
      setSelectedRegion(r);
    }
  }, [router.isReady, router.query?.region]);
  
  const regions = [
    { id: "all", label: "All Destinations" },
    { id: "himachal", label: "Himachal Pradesh" },
    { id: "uttarakhand", label: "Uttarakhand" },
    { id: "rajasthan", label: "Rajasthan" },
    { id: "international", label: "International" },
    { id: "other", label: "Rest of India" },
  ];

  const filtered = tours.filter(
    (t) => selectedRegion === "all" || t.region === selectedRegion
  );

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingTop: "85px" }}>
      <SEOHead
        title="Tour Packages in India & Abroad | Humsafar Community"
        description="Compare Humsafar Community tours to Manali, Kasol, Spiti, Uttarakhand, Rajasthan and beyond. View each trip's itinerary, pickup points and starting price."
        keywords="group tours India, travel packages, Humsafar Community tours"
        schemas={[{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Humsafar Community Tour Packages",
          itemListElement: tours.map((tour, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: tour.title,
            url: `${packageOrigin}/packages/${encodeURIComponent(tour.slug)}`,
          })),
        }]}
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Tour Packages", path: "/packages" }]}
        site={dynamicSite}
        seo={seoData}
        url="/packages"
      />

      <Navbar site={dynamicSite} isSolid={true} />

      <main style={{ maxWidth: 1100, margin: "40px auto", padding: "0 20px" }}>
        <h1 style={{ fontFamily: "var(--sans)", fontSize: 40, marginBottom: 16 }}>Tour Packages in India and Abroad</h1>
        <p style={{ maxWidth: 680, margin: "0 0 20px", color: "#334155", lineHeight: 1.7 }}>
          Compare group trips, Himalayan treks and international getaways. Choose a region,
          then open a trip to see its itinerary, pickup details, inclusions and starting price.
        </p>
        <nav aria-label="Tour packages by destination">
          <ul style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", listStyle: "none", padding: 0, margin: "0 0 28px" }}>
            {destinationGuides.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} style={{ color: "#065f46", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 }}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <h2 style={{ fontSize: 24, marginBottom: 16 }}>Browse trips by region</h2>
        
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40 }}>
          {regions.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={selectedRegion === r.id}
              onClick={() => setSelectedRegion(r.id)}
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                border: "none",
                background: selectedRegion === r.id ? "#064e3b" : "#fff",
                color: selectedRegion === r.id ? "#fff" : "#64748b",
                cursor: "pointer",
                fontWeight: 600,
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
              }}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: 30 }}>
          {filtered.map((tour, idx) => (
            <TourCard key={tour._id || tour.slug || idx} tour={tour} />
          ))}
        </div>
        
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "100px", color: "#64748b" }}>
            No packages found in this category.
          </div>
        )}
      </main>

      <Footer dynamicSite={dynamicSite} />
    </div>
  );
}

export async function getStaticProps() {
  const data = await getFreshData();
  return {
    props: {
      tours: data.TOURS,
      site: data.SITE,
      seo: data.SEODATA,
    },
    revalidate: 60,
  };
}
