// app/sitemap-countries.xml/route.ts
import { fetchData, generateUrlWithAlternates } from "@/helpers/sitemapHelpers/sitemapHelpers";
import { BlogPost } from "@/types/blogTypes";

export async function GET() {
  const res = await fetchData(
    `${process.env.NEXT_PUBLIC_API_URL}/api/blogs`,
    7200
  );

  const posts: BlogPost[] = res?.data || [];

  const urls = posts
    .map((post) =>
      generateUrlWithAlternates(
        "blog",
        post.slug,
        post.updatedAt,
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
