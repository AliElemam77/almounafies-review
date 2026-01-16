import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import CityHeroSection from "@/components/pages-components/cities/cityDetails/cityHeroSection/CityHeroSection";
import CityTabsContent from "@/components/pages-components/cities/cityDetails/cityTabsContent/CityTabsContent";
import { City } from "@/types/citiesTypes";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";

interface SingleCityResponse {
  success: boolean;
  message: string;
  data: City;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string; lang: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities/${id as string}`,
    { cache: "no-store" }
  );

  if (!res.ok) notFound();

  const hotel = await res.json();
  const seo = hotel?.data?.seo || {};

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/cities/${seo.slugUrl}`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/cities/${seo.slugUrl}`,
        ar: `https://www.almounafies.com/ar/cities/${seo.slugUrl}`,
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
async function getCity(id: string): Promise<City> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities/${id}`,
    { cache: "no-store" }
  );
  if (!res.ok) notFound();;

  const data: SingleCityResponse = await res.json();
  return data.data;
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ id: string; lang: string }>;
}) {
  const { id, lang } = await params;
  const city = await getCity(id);
  const currentLang = lang.toLowerCase();

  const tabs = [
    { id: "overview", labelEn: "Overview", labelAr: "نظرة عامة" },
    { id: "attractions", labelEn: "Attractions", labelAr: "المعالم السياحية" },
    { id: "weather", labelEn: "Weather", labelAr: "الطقس" },
    { id: "gallery", labelEn: "Gallery", labelAr: "المعرض" },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["City", "TouristDestination"],
        "@id": `https://www.almounafies.com/${lang}/cities/${city.seo.slugUrl}`,
        name:
          lang === "en"
            ? city.seo.title ?? city.name
            : city.seo.titleAr ?? city.nameAr,
        description:
          lang === "en"
            ? city.seo.metaDescription ?? city.description
            : city.seo.metaDescriptionAr ?? city.descriptionAr,
        ...(city.images?.length > 0 && { image: city.images[0].url }),
        geo: {
          "@type": "GeoCoordinates",
          latitude: city.coordinates?.latitude,
          longitude: city.coordinates?.longitude,
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: {
            "@type": "Country",
            name: lang === "en" ? city.country.name : city.country.nameAr,
          },
        },
        isPartOf: {
          "@type": "Country",
          name: lang === "en" ? city.country.name : city.country.nameAr,
          identifier: city.country.code,
        },
        hasPart: [
          ...(city.packages || []).map((pkg) => ({
            "@type": "TouristTrip",
            name: lang === "en" ? pkg.title : pkg.titleAr,
            description: lang === "en" ? pkg.description : pkg.descriptionAr,
            url: `https://www.almounafies.com/${lang}/packages/${pkg._id}`,
          })),
          ...(city.cityTours || []).map((tour) => ({
            "@type": "TouristTrip",
            name: lang === "en" ? tour.title : tour.titleAr,
            description: lang === "en" ? tour.description : tour.descriptionAr,
            ...(tour.images?.length > 0 && { image: tour.images[0].url }),
            url: `https://www.almounafies.com/${lang}/city-tours/${tour._id}`,
          })),
        ],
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
            name: lang === "en" ? "Cities" : "المدن",
            item: `https://www.almounafies.com/${lang}/cities`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: lang === "en" ? city.name : city.nameAr,
            item: `https://www.almounafies.com/${lang}/cities/${city.seo.slugUrl}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="breadcrumb-container bg-white">
        <div className="container mx-auto">
          <Breadcrumb
            lang={currentLang}
            items={[
              { label: "Cities", labelAr: "المدن", href: "/cities" },
              {
                label: currentLang === "en" ? city.name : city.nameAr,
                labelAr: currentLang === "en" ? city.name : city.nameAr,
                isActive: true,
              },
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <CityHeroSection data={city} currentLang={currentLang} />

      {/* Tabs + Content */}
      <CityTabsContent tabs={tabs} currentLang={currentLang} city={city} />
      <Script
        id="city-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
