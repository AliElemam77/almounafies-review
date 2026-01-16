import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import CardLoader from "@/components/common/cardLoader/CardLoader";
import CommonHeader from "@/components/common/header/CommonHeader";
import PackageCityCountryCategoryCard from "@/components/pages-components/packages/packageCityCountryCategoryCard/PackageCityCountryCategoryCard";
import { Root } from "@/types/typedCityPackages";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import React from "react";
export async function generateMetadata({
  params,
}: {
  params: Promise<{
    lang: string;
    packageTypeSlug: string;
    countrySlug: string;
  }>;
}): Promise<Metadata> {
  const { lang, packageTypeSlug, countrySlug } = await params;
  const resolvedParams = await params;
  const arr = Object.values(resolvedParams);
  arr.splice(1, 0, "packages");
  const paramsString = arr.join("/");
  const { data } = await getSeoData(countrySlug, packageTypeSlug);
  const seo = data.seo;

  const isArabic = lang === "ar";

  const title = isArabic ? seo.metaTitleAr : seo.metaTitle;
  const description = isArabic ? seo.metaDescriptionAr : seo.metaDescription;
  const keywords = isArabic ? seo.keywordsAr : seo.keywords;
  const ogTitle = isArabic ? seo.ogTitle : seo.ogTitle;
  const ogDescription = isArabic ? seo.ogDescription : seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${paramsString}`;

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

async function getSeoData(countrySlug?: string, packageTypeSlug?: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries/${countrySlug}/package-types/${packageTypeSlug}`,
    { cache: "no-store" }
  );

  if (!res.ok) notFound();
  const data = res.json();
  return data;
}
const getPackages = async (countrySlug: string, packageTypeSlug: string) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/countries/${countrySlug}/packages?packageType=${packageTypeSlug}`,
      { cache: "no-store" }
    );
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }
    const data = (await res.json()) as Root;
    return data;
  } catch (error) {
    console.error("Error fetching packages:", error);
  }
};

export default async function page({
  params,
}: {
  params: Promise<{
    lang: string;
    packageTypeSlug: string;
    countrySlug: string;
  }>;
}) {
  const { lang, packageTypeSlug, countrySlug } = await params;
  const data = await getPackages(countrySlug, packageTypeSlug);
  const { data: seoData } = await getSeoData(countrySlug, packageTypeSlug);
  const isEnglish = lang == "en";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: isEnglish ? "Home" : "الصفحة الرئيسية",
            item: "https://www.almounafies.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: isEnglish ? "Packages" : "الباقات",
            item: `https://www.almounafies.com/${lang}/packages`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: packageTypeSlug,
            item: `https://www.almounafies.com/${lang}/packages/${packageTypeSlug}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: countrySlug,
            item: `https://www.almounafies.com/${lang}/packages/${packageTypeSlug}/${countrySlug}`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: isEnglish
          ? "الباقات السياحية المتاحة"
          : "Available Tourist Packages",
        numberOfItems: data?.data.packages.length,
        itemListElement: data?.data.packages.map((pkg, index) => ({
          "@type": "TouristTrip",
          position: index + 1,
          name: isEnglish
            ? pkg.seo?.metaTitle || pkg.title
            : pkg.seo?.metaTitleAr || pkg.titleAr,
          description: isEnglish
            ? pkg.seo?.metaDescription || pkg.description
            : pkg.seo?.metaDescriptionAr || pkg.descriptionAr,
          image: pkg.images?.coverImage || undefined,
          url: `https://www.almounafies.com/${lang}/packages/${packageTypeSlug}/${countrySlug}/${
            pkg.seo?.slugUrl || pkg._id
          }`,
          touristType: "GroupTour",
          duration: pkg.duration?.days
            ? `P${pkg.duration.days}D${pkg.duration.days}N`
            : undefined,
          provider: {
            "@type": "TravelAgency",
            name: "Almounafies Travel & Tourism",
            url: "https://www.almounafies.com",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+20123456789",
              contactType: "customer service",
              availableLanguage: ["ar", "en"],
              url: "https://wa.me/20123456789",
            },
          },
          potentialAction: {
            "@type": "ContactAction",
            target: `https://wa.me/20123456789`,
            name: isEnglish ? "Contact via WhatsApp" : "اتصل بواتساب",
          },
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="packages-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* Breadcrumb */}
      <div className="breadcrumb-container">
        <div className="container mx-auto ">
          <Breadcrumb
            lang={lang}
            items={[
              {
                label: "Packages Types",
                labelAr: "نوع الباقات",
                href: `/packages`,
              },
              {
                label: "Countries",
                labelAr: "البلدان",
                href: `/packages/${packageTypeSlug}`,
              },
              {
                label: "Packages",
                labelAr: "الباقات",
                isActive: true,
              },
            ]}
          />
        </div>
      </div>
      <div className="min-h-screen mx-auto container px-4 md:px-0 py-11 text-2xl font-bold">
        <CommonHeader
          lang={lang}
          titleAr={seoData?.header?.header_TitleAr || "الباقات"}
          titleEn={seoData?.header?.header_Title || "Packages"}
          descriptionAr={seoData?.header?.header_DescriptionAr}
          descriptionEN={seoData?.header?.header_Description}
        />
        <div className="content grid grid-cols-1 md:grid-cols-2 gap-4">
          {data?.data.packages.map((pkg) => (
            <PackageCityCountryCategoryCard
              key={pkg._id}
              packageTypeSlug={packageTypeSlug}
              countrySlug={countrySlug}
              pkg={pkg}
              lang={lang}
            />
          ))}
          {data?.data.packages.length === 0 &&
            Array.from({ length: 2 }).map((_, index) => (
              <CardLoader key={index} />
            ))}
        </div>
      </div>
    </>
  );
}
