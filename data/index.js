// ============================================================
// data/index.js — All tours, blogs, banners + SEO data
// Humsafar Community v5.0
// ============================================================

/**
 * Server-side only: Reads fresh data directly from disk to bypass Webpack cache.
 * Use this in getStaticProps/getServerSideProps.
 */
import { createClient } from 'next-sanity';
import { mergeSocials } from "./socials";
import { youtubeId } from "../lib/youtube";
import { urlFor } from '../lib/sanity.image';
import { withPublishedGuides } from "./published-guides";
import { withLegacyGuideContent } from "./legacy-guide-content";
import { prepareManaliCoupleTour } from "../lib/manaliCouple";
import { CHANDIGARH_HIMACHAL_TOUR } from "../lib/destinationGrowth";

const staticData = require('./data.json');

function prepareTour(tour) {
  const prepared = prepareManaliCoupleTour(tour);
  if (prepared.slug !== "winter-spiti-group-trip-delhi-to-delhi") return prepared;

  // Keep the legacy description focused on the route. The offer supplies the current price.
  return {
    ...prepared,
    directAnswer: (prepared.directAnswer || "").replace(/ starting at ₹16,800 \+ 5% GST per person on triple sharing \(₹18,800 \+ GST double sharing\)/, ""),
    seoDesc: (prepared.seoDesc || "").replace(/\s+Starts at ₹17,?500 \+ GST\.$/, ""),
  };
}

export const SITE = {
  ...staticData.SITE,
  whatsapp: (staticData.SITE.whatsapp || "916268496389").toString().replace(/\D/g, "")
};
export const TOURS = staticData.TOURS.map(prepareTour);
export const BLOGS = withPublishedGuides((staticData.BLOGS || []).map((blog) => ({
  ...blog,
  content: withLegacyGuideContent(blog.slug, blog.content || []),
})));
export const BANNERS = staticData.BANNERS;
export const REVIEWS = staticData.REVIEWS;

const client = createClient({
  projectId: 'fghdctku',
  dataset: 'production',
  apiVersion: '2024-03-01',
  useCdn: false, // Ensures we always get fresh CMS data
});

export async function getFreshData() {
  try {
    const sanityData = await client.fetch(`{
      "SITE": *[_type == "siteSettings" && _id == "siteSettings"][0],
      "SEODATA": *[_type == "seoSettings" && _id == "seoSettings"][0],
      "ABOUT": *[_type == "aboutPage" && _id == "aboutPage"][0],
      "TOURS": *[_type == "tour" && defined(slug.current)] {
        ...,
        "slug": slug.current,
        "img": img // Get full object for builder
      },
      "BLOGS": *[_type == "blog" && defined(slug.current)] {
        ...,
        "relatedTourSlugs": relatedTours[]->slug.current,
        "slug": slug.current,
        coverImage
      },
      "DESTINATIONS": *[_type == "destination" && defined(image)] | order(order asc) { _id, name, group, region, link, textColor, "image": image, "alt": image.alt },
      "REVIEWS": *[_type == "review" && defined(text)] | order(featured desc, _createdAt desc)[0...40] { _id, author, city, trip, rating, text, date, source, "photo": photo, "tourSlug": tour->slug.current },
      "VIDEOS": *[_type == "video" && defined(youtubeUrl)] | order(order asc, _createdAt desc)[0...12] { _id, title, youtubeUrl, "thumbnail": thumbnail },
      "BANNERS": *[_type == "banner"] {
        ...,
        "url": image // Get full object for builder
      }
    }`);

    // Merge logic: Use Sanity data if it exists, otherwise use staticData
    // Ensure TOURS and BLOGS are arrays and only contain items with string slugs
    const tours = (sanityData.TOURS || []).map(t => ({
      ...prepareTour(t),
      img: t.img ? urlFor(t.img) : (typeof t.img === 'string' ? t.img : ""),
      gallery: (t.gallery || []).map(g => urlFor(g)),
      attractions: (t.attractions || []).filter(a => a && a.name).map(a => ({ name: a.name, description: a.description || "", image: a.image ? urlFor(a.image) : "" })),
      price: t.price || 0,
      rating: t.rating || 5.0,
      reviews: t.reviews || 0
    }));
    const featuredIndex = tours.findIndex((tour) => tour.slug === CHANDIGARH_HIMACHAL_TOUR);
    if (featuredIndex > 0) tours.unshift(...tours.splice(featuredIndex, 1));

    const blogs = (sanityData.BLOGS || [])
      .filter(b => b.title && b.slug) // SXO: Filter out drafts/broken posts
      .map(b => {
        // Extract plain text for excerpt if missing
        const firstText = (b.content || [])
          .find(block => block._type === 'block' || block.type === 'para')
          ?.children?.map(c => c.text || "").join("") || 
          (b.content || []).find(block => block.text)?.text || "";

        return {
          ...b,
          category: b.category || "Travel",
          readTime: b.readTime || 5,
          excerpt: b.excerpt || (firstText ? (firstText.slice(0, 160) + "...") : "Read our latest travel guide and plan your next adventure with Humsafar Community."),
          coverImage: b.coverImage ? urlFor(b.coverImage) : "",
          coverImageAlt: typeof b.coverImage?.alt === "string" ? b.coverImage.alt.trim() : "",
          // Normalize content format
          content: withLegacyGuideContent(b.slug, (b.content || []).map(block => {
            if (!block) return null;
            // Handle images in content
            if (block._type === 'image' || block.type === 'img') {
              return { 
                type: 'img', 
                url: urlFor(block.url || block),
                caption: block.caption || "" 
              };
            }
            // Handle PortableText blocks (keep bold, italic, links and bullet lists)
            if (block._type === 'block') {
              const defs = block.markDefs || [];
              const text = (block.children || []).map((c) => {
                let t = c.text || "";
                if (!t.trim()) return t;
                (c.marks || []).forEach((m) => {
                  if (m === 'strong') t = `**${t}**`;
                  else if (m === 'em') t = `*${t}*`;
                  else {
                    const d = defs.find((x) => x._key === m);
                    if (d && d._type === 'link' && d.href) t = `[${t}](${d.href})`;
                  }
                });
                return t;
              }).join("");
              if (block.listItem) {
                return { type: 'para', text: `${block.listItem === 'number' ? '1.' : '-'} ${text}` };
              }
              if (block.style === 'h2' || block.style === 'h3' || block.style === 'h4') {
                const plain = (block.children || []).map((c) => c.text || "").join("");
                return { type: block.style === 'h2' ? 'h2' : 'h3', text: plain };
              }
              return { type: 'para', text };
            }
            return block;
          }).filter(Boolean))
        };
      });

    const banners = (sanityData.BANNERS || []).map(bn => ({
      ...bn,
      id: bn.id || bn._id || `banner-${Math.random()}`,
      url: bn.url ? urlFor(bn.url) : ""
    }));

    const site = {
      ...staticData.SITE,
      ...sanityData.SITE,
      socials: mergeSocials(sanityData.SITE?.socials || staticData.SITE.socials),
    };
    
    site.popupImage = sanityData.SITE?.popupImage ? urlFor(sanityData.SITE.popupImage) : "";

    site.trustLogos = (sanityData.SITE?.trustLogos || [])
      .filter((l) => l && l.logo)
      .map((l) => ({ name: l.name || "", url: l.url || "", logo: urlFor(l.logo) }));

    // Sanitize WhatsApp number (must be digits only for wa.me)
    if (site.whatsapp) {
      site.whatsapp = site.whatsapp.toString().replace(/\D/g, "");
    } else {
      site.whatsapp = "916268496389"; // Absolute fallback
    }

    // TOURS are fetched strictly from Sanity CMS
    const finalTours = tours;

    const finalBlogs = withPublishedGuides(blogs);

    // BANNERS are fetched strictly from Sanity CMS
    const finalBanners = banners;

    return {
      SITE: site,
      SEODATA: sanityData.SEODATA || {},
      ABOUT: sanityData.ABOUT || null,
      DESTINATIONS: (sanityData.DESTINATIONS || []).map(d => ({ ...d, image: urlFor(d.image) })),
      TOURS: finalTours,
      BLOGS: finalBlogs,
      BANNERS: finalBanners,
      VIDEOS: (sanityData.VIDEOS || [])
        .map((v) => ({ _id: v._id, title: v.title || "", youtubeId: youtubeId(v.youtubeUrl), thumb: v.thumbnail ? urlFor(v.thumbnail) : "" }))
        .filter((v) => v.youtubeId),
      REVIEWS: (sanityData.REVIEWS || []).map((r) => ({ ...r, photo: r.photo ? urlFor(r.photo) : "" })),
    };
  } catch (error) {
    console.error("Sanity fetch failed, falling back to static data", error);
    return {
      SITE,
      TOURS,
      BLOGS,
      BANNERS,
      REVIEWS: [],
      VIDEOS: [],
      SEODATA: {},
      ABOUT: null,
      DESTINATIONS: []
    };
  }
}

export function generateOrganizationSchema(site = SITE) {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/logo.png`,
      width: 600,
      height: 600,
    },
    description:
      "Humsafar Community is an Indian travel agency offering group tours to Manali, Spiti and Kasol, as well as private Himalayan itineraries.",
    telephone: site.phone,
    foundingDate: site.founded,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gwalior",
      addressRegion: "Madhya Pradesh",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.lat,
      longitude: site.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    priceRange: "₹₹",
    sameAs: Object.values(mergeSocials(site.socials)).filter(Boolean),
  };
}

export function generateTourSchema(tour, site = SITE) {
  const price = Number(tour.price);
  const hasPrice = Number.isFinite(price) && price > 0;
  const days = tour.itinerary || [];
  return {
    "@context": "https://schema.org",
    "@type": hasPrice ? ["Product", "TouristTrip"] : "TouristTrip",
    "@id": `${site.url}/packages/${tour.slug}${hasPrice ? "#product" : "#trip"}`,
    name: tour.title,
    description: tour.seoDesc,
    image: tour.img,
    url: `${site.url}/packages/${tour.slug}`,
    ...(hasPrice
      ? {
          offers: {
            "@type": "Offer",
            price,
            priceCurrency: "INR",
            seller: {
              "@type": "TravelAgency",
              name: site.name,
              url: site.url,
            },
          },
        }
      : {}),
    provider: {
      "@type": "TravelAgency",
      "@id": `${site.url}/#organization`,
      name: site.name,
    },
    itinerary: hasPrice ? days.map((day) => ({
      "@type": "TouristAttraction",
      name: day.title,
      description: day.desc,
    })) : {
      "@type": "ItemList",
      itemListElement: days.map((day, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: day.title,
        description: day.desc,
      })),
    },
  };
}

export function generateArticleSchema(blog, site = SITE) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${site.url}/blog/${blog.slug}`,
    headline: blog.seoTitle || blog.title,
    description: blog.seoDesc || blog.excerpt,
    ...(blog.coverImage ? {
      image: {
        "@type": "ImageObject",
        url: new URL(blog.coverImage, "https://www.humsafarcommunity.com").toString(),
        ...(blog.coverImageAlt ? { caption: blog.coverImageAlt } : {}),
      },
    } : {}),
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt || blog.publishedAt,
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${site.url}/logo.png` },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/blog/${blog.slug}`,
    },
    keywords: blog.keywords,
    articleSection: blog.category,
    wordCount: (blog.readTime || 5) * 200,
    inLanguage: "en-IN",
    ...(blog.faqs?.length > 0
      ? {
          mainEntity: blog.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : {}),
  };
}

export function generateFAQSchema(faqs, site = SITE) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
        author: { "@type": "Organization", name: site.name },
      },
    })),
  };
}

export function generateBreadcrumbSchema(items, site = SITE) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function generateWebsiteSchema(site = SITE) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description:
      "Group tours, Himalayan treks and custom trips across India with Humsafar Community",
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    publisher: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
    },
  };
}
