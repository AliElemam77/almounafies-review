// app/sitemap-travel-guide.xml/route.ts
import { Country } from "@/types/countryTypes";
import { fetchData, generateUrlWithAlternates } from "@/helpers/sitemapHelpers/sitemapHelpers";

export async function GET() {
    const res = await fetchData(
        `${process.env.NEXT_PUBLIC_API_URL}/api/countries?limit=0`,
        7200
    ); // 2 hours cache

    const countries: Country[] = res?.data?.countries || [];

    const urls = countries
        .map((country) =>
            generateUrlWithAlternates(
                "travel-guide",
                country.seo.slugUrl,
                country.updatedAt,
                "weekly",
                0.80
            )
        )
        .join("");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
        `        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
        `${urls}\n</urlset>`;

    return new Response(xml, {
        status: 200,
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=7200",
            "X-Robots-Tag": "noindex, follow",
        },
    });
}
