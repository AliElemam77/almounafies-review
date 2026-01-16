import { NextResponse } from "next/server";

export async function GET() {
  const staticPages = [
    { path: "", priority: 1.0, changefreq: "daily" },
    { path: "packages", priority: 0.80, changefreq: "daily" },
    { path: "trips", priority: 0.80, changefreq: "yearly" },
    { path: "hotels", priority: 0.80, changefreq: "weekly" },
    { path: "services", priority: 0.80, changefreq: "yearly" },
    { path: "travel-guide", priority: 0.80, changefreq: "weekly" },
    { path: "cities", priority: 0.80, changefreq: "weekly" },
    { path: "city-tours", priority: 0.80, changefreq: "weekly" },
    { path: "blog", priority: 0.80, changefreq: "daily" },
    { path: "about", priority: 0.80, changefreq: "yearly" },
    { path: "terms", priority: 0.80, changefreq: "yearly" },
    { path: "contact", priority: 0.80, changefreq: "yearly" },
    { path: "privacy", priority: 0.80, changefreq: "yearly" },
    { path: "faqs", priority: 0.80, changefreq: "yearly" },
  ];

  const BASE_URL = "https://www.almounafies.com";

  const generateStaticUrls = () => {
    return staticPages
      .map(({ path, priority, changefreq }) => {
        const url = path ? `/${path}` : "";
        return `
    <url>
      <loc>${BASE_URL}/ar${url}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>${changefreq}</changefreq>
      <priority>${priority}</priority>
    </url>

    <url>
      <loc>${BASE_URL}/en${url}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>${changefreq}</changefreq>
      <priority>${priority}</priority>
    </url>
    `;
      })
      .join("");
  };

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
          xmlns:xhtml="http://www.w3.org/1999/xhtml">
    ${generateStaticUrls()}
  </urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=86400",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}