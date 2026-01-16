import CityToursClient from "@/components/pages-components/city-tours/cityToursClient/CityToursClient";
import { CityTour } from "@/types/cityToursTypes";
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
  const canonicalUrl = `https://www.almounafies.com/${lang}/city-tours`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/city-tours`,
        ar: `https://www.almounafies.com/ar/city-tours`,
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
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/city-tours`,
    { cache: "no-store" }
  );
  const data = res.json();
  return data;
}
async function getCityTours(): Promise<{
  tours: CityTour[];
  total: number;
  seoPage: SeoPage;
}> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/city-tours?limit=0`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch city tours");
  }

  const data = await res.json();

  return {
    tours: data.data.tours,
    total: data.data.total,
    seoPage: data.seoPage,
  };
}

export default async function CityToursPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { tours, total, seoPage } = await getCityTours();
  const resolvedLang = await params;
  const lang = resolvedLang.lang.toLowerCase();
  const toursSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: lang === "en" ? seoPage?.metaTitle : seoPage?.metaTitleAr,
        description:
          lang === "en" ? seoPage?.metaDescription : seoPage?.metaDescriptionAr,
        url: `https://www.almounafies.com/${lang}/city-tours`,
        inLanguage: lang === "en" ? "en" : "ar",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: tours?.length || 0,
          itemListElement:
            tours?.map((tour, index) => ({
              "@type": "TouristTrip",
              position: index + 1,
              name: lang === "en" ? tour?.title : tour?.titleAr,
              description:
                lang === "en" ? tour?.description : tour?.descriptionAr,
              touristType: "Tourist",
              offers:
                tour?.packages?.map((pkg) => ({
                  "@type": "Offer",
                  name: lang === "en" ? pkg?.name : pkg?.nameAr,
                  description:
                    lang === "en" ? pkg?.description : pkg?.descriptionAr,
                  price: pkg?.price,
                  priceCurrency: pkg?.currency,
                  availability: "https://schema.org/InStock",
                  url: `https://www.almounafies.com/${lang}/city-tours/${tour?.seo?.slugUrl}`,
                  provider: {
                    "@type": "Organization",
                    name: "Almounafies Travel & Tourism",
                    url: "https://www.almounafies.com",
                  },
                })) || [],
            })) || [],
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
            name: lang === "en" ? "City Tours" : "الجولات",
            item: `https://www.almounafies.com/${lang}/city-tours`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <div className="min-h-screen">
        <Script
          type="application/ld+json"
          id="city-tours-schema"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(toursSchema) }}
        />

        <CityToursClient
          tours={tours}
          total={total}
          lang={lang}
          seoPage={seoPage}
        />
      </div>
    </>
  );
}
