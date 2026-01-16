import CardLoader from "@/components/common/cardLoader/CardLoader";
import TripsMainPage from "@/components/pages-components/trips/tripsMainPage/TripsMainPage";
import { Root } from "@/types/airLinesTypes";
import { Metadata } from "next";
import Script from "next/script";
import React from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { data } = await getTripsData();
  const seo = { ...data };

  const isArabic = lang === "ar";

  const title = isArabic ? seo.metaTitleAr : seo.metaTitle;
  const description = isArabic ? seo.metaDescriptionAr : seo.metaDescription;
  const keywords = isArabic ? seo.keywordsAr : seo.keywords;
  const ogTitle = isArabic ? seo.ogTitle : seo.ogTitle;
  const ogDescription = isArabic ? seo.ogDescription : seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/${seo.slugUrl}`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/${seo.slugUrl}`,
        ar: `https://www.almounafies.com/ar/${seo.slugUrl}`,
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
      locale: isArabic ? "ar_AR" : "en_US",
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

async function getTripsData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/trips`
  );
  const data = await res.json();
  return data;
}
async function getAirlines() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/airlines`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const airlines = (await response.json()) as Root;
    return airlines.data;
  } catch (error) {
    console.error("Error fetching airlines data:", error);
    return [];
  }
}
export default async function FlightBooking({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedLang = await params;
  const currentLang = resolvedLang.lang.toLowerCase();
  const { airlines } = (await getAirlines()) as Root["data"];
  const { data } = await getTripsData();
  const isEnglish = currentLang === "ar";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": isEnglish
          ? "https://www.almounafies.com/en/trips"
          : "https://www.almounafies.com/ar/trips",
        url: isEnglish
          ? "https://www.almounafies.com/en/trips"
          : "https://www.almounafies.com/ar/trips",
        name: isEnglish ? "Trips – Almounafies" : " الرحلات – Almounafies",
        description: isEnglish
          ? "Browse popular airlines and travel bookings on Almounafies."
          : "استعرض أشهر شركات الطيران والحجوزات السياحية عبر المنافس.",
        inLanguage: isEnglish ? "en" : "ar",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: isEnglish ? "Home" : "الصفحة الرئيسية",
              item: isEnglish
                ? "https://www.almounafies.com/en"
                : "https://www.almounafies.com/ar",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: isEnglish ? "Trips" : "الرحلات",
              item: isEnglish
                ? "https://www.almounafies.com/en/trips"
                : "https://www.almounafies.com/ar/trips",
            },
          ],
        },
        mainEntity: {
          "@type": "ItemList",
          name: isEnglish ? "Airlines" : "شركات الطيران",
          numberOfItems: airlines.length,
          itemListElement: airlines.map((airline, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Airline",
              name: isEnglish ? airline.name : airline.nameAr,
              image: airline.image?.url || undefined,
            },
          })),
        },
        publisher: {
          "@id": "https://www.almounafies.com#organization",
        },
      },
      {
        "@type": "TravelAgency",
        "@id": "https://www.almounafies.com#organization",
        name: "Almounafies",
        url: "https://www.almounafies.com",
        logo: "https://www.almounafies.com/logo.png",
      },
    ],
  };

  return (
    <>
      <Script
        id="package-types-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="min-h-screen">
        <TripsMainPage
          currentLang={currentLang}
          heroData={data?.hero}
          headerData={data?.header}
        />
        <h2 className="text-3xl md:text-4xl text-[var(--primary-color)] font-extrabold text-center mb-6 px-4 md:px-0">
          {currentLang === "en" ? "Popular Airlines" : "اشهر خطوط الطيران"}
        </h2>
        {/* Air-Lines */}
        <div className="container mx-auto px-4 md:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-10">
          {airlines.map((airline) => (
            <AirlineCard
              lang={currentLang}
              key={airline._id}
              airline={airline}
            />
          ))}
        </div>
      </div>
    </>
  );
}

const AirlineCard = ({
  airline,
  lang,
}: {
  airline: { name: string; nameAr: string; image?: { fullUrl: string } } | null;
  lang: string;
}) => {
  if (!airline) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-10">
        {Array.from({ length: 4 }).map((_, index) => (
          <CardLoader key={index} />
        ))}
      </div>
    );
  }

  const backgroundImage = airline.image?.fullUrl
    ? `url(${airline.image.fullUrl})`
    : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

  return (
    <div
      className="relative h-64 w-full mx-auto overflow-hidden transition-all duration-500 transform shadow-lg cursor-pointer group rounded-2xl hover:shadow-2xl hover:scale-105"
      style={{
        backgroundImage: backgroundImage,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* الطبقة المظلمة للنص */}
      <div className="absolute inset-0 transition-all duration-500 bg-black/20 group-hover:bg-black/40"></div>

      {/* المحتوى */}
      <div className="relative flex flex-col justify-end h-full p-6">
        <div className="transition-transform duration-500 transform translate-y-4 group-hover:translate-y-0">
          <h3
            className="mb-2 text-3xl font-bold text-white font-arabic drop-shadow-lg"
            dir="rtl"
          >
            {lang === "en" ? airline.name : airline.nameAr}
          </h3>

          <div
            className="flex items-center text-sm text-yellow-500 transition-opacity duration-700 opacity-0 group-hover:opacity-100"
            dir="rtl"
          >
            <svg
              className="w-4 h-4 ml-2"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
            </svg>
            {lang === "en" ? "Airline" : "شركة طيران"}
          </div>
        </div>
      </div>

      {/* تأثيرات الإضاءة */}
      <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-t from-transparent via-transparent to-white/10 group-hover:opacity-100"></div>
      <div className="absolute w-2 h-2 transition-all duration-500 bg-yellow-500 rounded-full opacity-0 top-4 right-4 group-hover:opacity-60 group-hover:scale-150"></div>
      <div className="absolute w-1 h-1 transition-all duration-700 bg-yellow-500 rounded-full opacity-0 top-6 right-8 group-hover:opacity-40 group-hover:scale-200"></div>

      {/* حدود متوهجة */}
      <div className="absolute inset-0 transition-all duration-500 border-2 border-white/0 group-hover:border-white/30 rounded-2xl"></div>
    </div>
  );
};
