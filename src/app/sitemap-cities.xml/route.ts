// app/sitemap-countries.xml/route.ts
import { City } from "@/types/citiesTypes";
import {
  fetchData,
  generateUrlWithAlternates,
} from "@/helpers/sitemapHelpers/sitemapHelpers";
import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetchData(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?limit=0`,
    7200
  );
  const cities = res?.data?.cities || [];

  const citiesUrls = cities
    .map((city: City) =>
      generateUrlWithAlternates(
        "cities",
        city.seo.slugUrl,
        city.updatedAt,
        "weekly",
        0.80
      )
    )
    .join("");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
          xmlns:xhtml="http://www.w3.org/1999/xhtml">
    ${citiesUrls}
  </urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=7200",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}
