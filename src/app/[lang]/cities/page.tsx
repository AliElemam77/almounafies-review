import CitiesClient from "@/components/pages-components/cities/citiesClient/CitiesClient";
import { City } from "@/types/citiesTypes";
import { SeoPage } from "@/types/seoPageTypes";
import { Metadata } from "next";
import Script from "next/script";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { data } = await getSeoData();
  const seo = { ...data };

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/cities`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/cities`,
        ar: `https://www.almounafies.com/ar/cities`,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
      locale: isEnglish ? "en_US" : "ar_AR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

async function getSeoData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/cities`,
    { cache: "no-store" }
  );
  const data = res.json();
  return data;
}

async function getCities(): Promise<{
  cities: City[];
  seoPage: SeoPage;
}> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?limit=0`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch cities");
  }

  const data = await res.json();

  return {
    cities: data.data.cities,
    seoPage: data.seoPage,
  };
}

export default async function CitiesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { cities, seoPage } = await getCities();

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: lang === "en" ? seoPage.metaTitle : seoPage.metaTitleAr,
        description:
          lang === "en" ? seoPage.metaDescription : seoPage.metaDescriptionAr,
        url: `https://www.almounafies.com/${lang}/cities`,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: cities.length,
          itemListElement: cities.map((city, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `https://www.almounafies.com/${lang}/cities/${city.seo.slugUrl}`,
            item: {
              "@type": "City",
              name: lang === "en" ? city?.name : city?.nameAr,
              description:
                lang === "en" ? city?.description : city?.descriptionAr,
              ...(city?.gallery?.length > 0 && {
                image: city.gallery[0].url,
              }),
              containedInPlace: {
                "@type": "Country",
                name: lang === "en" ? city.country.name : city.country.nameAr,
              },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: lang === "en" ? "Home" : "الصفحة الرئيسية",
            item: `https://www.almounafies.com/${lang}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: lang === "ar" ? "Cities" : "المدن",
            item: `https://www.almounafies.com/${lang}/cities`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen">
      <div id="cities-list">
        <CitiesClient
          total={cities.length}
          cities={cities}
          lang={lang.toLowerCase()}
          seoPage={seoPage}
        />
      </div>

      <Script
        id="cities-list-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
