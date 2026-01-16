const BASE_URL = "https://www.almounafies.com";

export async function fetchData(url: string, revalidate: number = 3600) {
  try {
    const res = await fetch(url, {
      next: { revalidate },
      headers: {
        "Cache-Control": `max-age=${revalidate}`,
      },
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
}

export function generateUrlWithAlternates(
  endpoint: string,
  slug: string,
  updatedAt: string,
  changeFrequency: string,
  priority: number | string
) {
  const lastmod = new Date(updatedAt).toISOString();
  const enUrl = `${BASE_URL}/en/${endpoint}/${slug}`;
  const arUrl = `${BASE_URL}/ar/${endpoint}/${slug}`;

  return `
    <url>
      <loc>${enUrl}</loc>
      <lastmod>${lastmod}</lastmod>
      <changefreq>${changeFrequency}</changefreq>
      <priority>${priority}</priority>
    </url>

    <url>
      <loc>${arUrl}</loc>
      <lastmod>${lastmod}</lastmod>
      <changefreq>${changeFrequency}</changefreq>
      <priority>${priority}</priority>
    </url>
    `;
}

export async function generatePackagesHierarchy(packageType: string) {
  const res = await fetchData(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries?hasPackages=true&packageType=${packageType}&limit=0`
  );
  const countries = res?.data?.countries || [];
  let urls = "";

  for (const country of countries) {
    urls += generateUrlWithAlternates(
      `packages/${packageType}`,
      country.seo.slugUrl,
      country.updatedAt,
      country.seo.changeFrequency,
      0.5
    );

    const packagesRes = await fetchData(
      `${process.env.NEXT_PUBLIC_API_URL}/api/countries/${country.seo.slugUrl}/packages?packageType=${packageType}`
    );
    const packages = packagesRes?.data?.packages || [];

    for (const pkg of packages) {
      const pkgRes = await fetchData(
        `${process.env.NEXT_PUBLIC_API_URL}/api/packages/${pkg.seo.slugUrl}`
      );
      const packageData = pkgRes?.data;

      if (packageData) {
        urls += generateUrlWithAlternates(
          `packages/${packageType}/${country.seo.slugUrl}`,
          packageData.seo.slugUrl,
          packageData.updatedAt,
          packageData.seo.changeFrequency,
          packageData.seo.priority || 0.5
        );
      }
    }
  }

  return urls;
}
