import React from "react";
import { CityDetailsContent } from "@/components/pages-components/city-tours/cityTourClientDetails/cityDetailsContent/CityDetailsContent";
import CityTourHero from "@/components/pages-components/city-tours/cityTourDetailsHero/CityTourHero";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import { Metadata } from "next";
import Script from "next/script";
import { Itinerary, Package } from "@/types/singleCityTour";
import { notFound } from "next/navigation";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/city-tours/${id as string}`,
    { cache: "no-store" }
  );

  const hotel = await res.json();
  const seo = hotel?.data?.seo || {};

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/city-tours/${seo.slugUrl}`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/city-tours/${seo.slugUrl}`,
        ar: `https://www.almounafies.com/ar/city-tours/${seo.slugUrl}`,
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
      locale: isEnglish ? "en_US" : "ar_EG",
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
async function getTourDetails(id: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/city-tours/${id}`,
    { cache: "no-store" }
  );
  const data = await res.json();
  if (!res.ok) notFound();
  return data;
}
export default async function CityTourPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const resolvedParams = await params;
  const { id, lang } = resolvedParams;
  const currentLang = lang;
  const { data } = await getTourDetails(id);

  const seo = data.seo || {};
  const tourSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "@id": `https://www.almounafies.com/${currentLang}/${
          seo?.slugUrl || data?._id
        }`,
        name:
          currentLang === "en"
            ? seo?.metaTitle || data?.title
            : seo?.metaTitleAr || data?.titleAr,
        description:
          currentLang === "en"
            ? seo?.metaDescription || data?.description
            : seo?.metaDescriptionAr || data?.descriptionAr,
        url: `https://www.almounafies.com/${currentLang}/${
          seo?.slugUrl || data?._id
        }`,
        image: seo?.ogImage || "https://www.almounafies.com/logo.png",
        inLanguage: currentLang === "en" ? "en" : "ar",
        provider: {
          "@type": "Organization",
          name: "Almounafies Travel & Tourism",
          url: "https://www.almounafies.com",
          logo: {
            "@type": "ImageObject",
            url: "https://www.almounafies.com/logo.png",
          },
        },
        touristType: "Tourist",
        duration: data?.duration ? `PT${data.duration}H` : "PT6H",
        itinerary:
          data?.itinerary?.map((item: Itinerary, index: number) => ({
            "@type": "TouristAttraction",
            name:
              currentLang === "en"
                ? item?.customLocation?.name
                : item?.customLocation?.nameAr,
            description:
              currentLang === "en" ? item?.description : item?.descriptionAr,
            position: index + 1,
            ...(item?.duration && { duration: `PT${item.duration}M` }),
          })) || [],
        offers:
          data?.packages?.map((pkg: Package) => ({
            "@type": "Offer",
            name: currentLang === "en" ? pkg?.name : pkg?.nameAr,
            description:
              currentLang === "en" ? pkg?.description : pkg?.descriptionAr,
            price: pkg?.price || 0,
            priceCurrency: pkg?.currency || "SAR",
            availability: "https://schema.org/InStock",
            url: `https://www.almounafies.com/${currentLang}/${
              seo?.slugUrl || data?._id
            }`,
          })) || [],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: currentLang === "en" ? "Home" : "الصفحة الرئيسية",
            item: `https://www.almounafies.com/${currentLang}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: currentLang === "en" ? "Cities" : "المدن",
            item: `https://www.almounafies.com/${currentLang}/cities`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: currentLang === "en" ? data?.city?.name : data?.city?.nameAr,
            item: `https://www.almounafies.com/${currentLang}/cities/${
              data?.city?.slugUrl || ""
            }`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: currentLang === "en" ? data?.title : data?.titleAr,
            item: `https://www.almounafies.com/${currentLang}/${
              seo?.slugUrl || data?._id
            }`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        type="application/ld+json"
        id="city-tour-schema"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tourSchema) }}
      />
      <div className="min-h-screen ">
        {/* Breadcrumb */}
        <div className="breadcrumb-container bg-white ">
          <div className="container mx-auto ">
            <Breadcrumb
              lang={currentLang}
              items={[
                {
                  label: "City Tours",
                  labelAr: "جولات المدن",
                  href: "/city-tours",
                },
                {
                  label: lang === "en" ? data.title : data.titleAr,
                  labelAr: lang === "en" ? data.title : data.titleAr,
                  isActive: true,
                },
              ]}
            />
          </div>
        </div>

        {/* Hero Section */}
        <CityTourHero data={data} currentLang={currentLang} />

        {/* Details Content */}
        <CityDetailsContent lang={currentLang} data={data} />
      </div>
    </>
  );
}
