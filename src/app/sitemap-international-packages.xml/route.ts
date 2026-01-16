import { generatePackagesHierarchy } from "@/helpers/sitemapHelpers/sitemapHelpers";
import { NextResponse } from "next/server";

export async function GET() {
  const packageType = "international-tour-packages";
  const urls = await generatePackagesHierarchy(packageType);

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
          xmlns:xhtml="http://www.w3.org/1999/xhtml">
    ${urls}
  </urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=1800",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}
