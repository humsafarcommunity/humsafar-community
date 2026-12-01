// Live XML sitemap for published CMS blog and tour package pages.
// Pages Router endpoint: /sitemap-content.xml
// It complements next-sitemap's build-time /sitemap.xml without changing any URLs.
import { getFreshData } from "../data";

const ORIGIN = "https://www.humsafarcommunity.com";

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function validSlug(value) {
  return typeof value === "string" &&
    value.length > 0 &&
    !value.includes("/") &&
    !value.includes("?") &&
    !value.includes("#") &&
    value !== "." && value !== "..";
}

function isoDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? null : date.toISOString();
}

function urlEntry(path, date) {
  const absolute = new URL(path, ORIGIN);
  const lastmod = isoDate(date);
  return `  <url><loc>${escapeXml(absolute.toString())}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
}

export default function CmsSitemap() {
  return null;
}

export async function getServerSideProps({ res }) {
  try {
    const { BLOGS = [], TOURS = [] } = await getFreshData();
    const paths = new Map();

    for (const blog of BLOGS) {
      if (!blog?.title || !validSlug(blog.slug)) continue;
      const path = `/blog/${encodeURIComponent(blog.slug)}`;
      paths.set(path, blog.updatedAt || blog.publishedAt || blog._updatedAt || null);
    }
    for (const tour of TOURS) {
      if (!tour?.title || !validSlug(tour.slug)) continue;
      const path = `/packages/${encodeURIComponent(tour.slug)}`;
      paths.set(path, tour.updatedAt || tour._updatedAt || null);
    }

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...[...paths.entries()].map(([path, date]) => urlEntry(path, date)),
      "</urlset>",
    ].join("\n");

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.statusCode = 200;
    res.end(xml);
  } catch (error) {
    console.error("CMS sitemap generation failed", error);
    res.statusCode = 503;
    res.end("CMS sitemap temporarily unavailable");
  }
  return { props: {} };
}
