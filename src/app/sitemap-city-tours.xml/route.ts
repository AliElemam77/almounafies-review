import { CityTour } from "@/types/cityToursTypes";
import { fetchData, generateUrlWithAlternates } from "@/helpers/sitemapHelpers/sitemapHelpers";
import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetchData(`${process.env.NEXT_PUBLIC_API_URL}/api/city-tours?limit=0`, 3600);
  const cityTours = res?.data?.tours || [];

  const cityToursUrls = cityTours
    .map((tour: CityTour) =>
      generateUrlWithAlternates(
        "city-tours",
        tour.seo.slugUrl,
        tour.updatedAt,
        "weekly",
        0.64
      )
    )
    .join("");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
          xmlns:xhtml="http://www.w3.org/1999/xhtml">
    ${cityToursUrls}
  </urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}