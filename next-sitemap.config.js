// next-sitemap.config.js
// Run: npx next-sitemap after build

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.humsafarcommunity.com",
  generateRobotsTxt: false, // We have our own custom robots.txt
  generateIndexSitemap: true,
  robotsTxtOptions: {
    additionalSitemaps: ["https://www.humsafarcommunity.com/sitemap-content.xml"],
  },
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 7000,
  
  // Exclude pages that shouldn't be indexed
  exclude: [
    "/admin",
    "/admin/*",
    "/api/*",
    "/404",
    "/500",
    "/search",
    "/search/*",
    "/sitemap-content.xml",
    "/crm",
    "/crm/*",
    "/private",
    "/private/*",
  ],

  // Custom priorities for different page types
  transform: async (config, path) => {
    // Homepage — highest priority
    if (path === "/") {
      return {
        loc: path,
        changefreq: "daily",
        priority: 1.0,
      };
    }

    // Manali landing page — the main keyword page
    if (/^\/(manali|spiti|kasol|jibhi)-tour-packages$/.test(path)) {
      return { loc: path, changefreq: "weekly", priority: 0.95 };
    }

    // Existing city-specific Manali landing pages. Keep each discoverable
    // in the XML sitemap; sitemap priority is not a Google ranking signal.
    if (/^\/manali-tour-packages\/(mumbai|pune|bangalore|hyderabad|ahmedabad|gwalior)$/.test(path)) {
      return { loc: path, changefreq: "weekly", priority: 0.8 };
    }

    // Tour package pages — very high priority
    if (path.startsWith("/packages/") && path !== "/packages") {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 0.9,
      };
    }

    // Package listing page
    if (path === "/packages") {
      return {
        loc: path,
        changefreq: "daily",
        priority: 0.85,
      };
    }

    // Blog posts — high priority for SEO
    if (path.startsWith("/blog/") && path !== "/blog") {
      return {
        loc: path,
        changefreq: "monthly",
        priority: 0.8,
      };
    }

    // Blog listing
    if (path === "/blog") {
      return {
        loc: path,
        changefreq: "weekly",
        priority: 0.75,
      };
    }

    return {
      loc: path,
      changefreq: config.changefreq,
      priority: config.priority,
    };
  },
};
