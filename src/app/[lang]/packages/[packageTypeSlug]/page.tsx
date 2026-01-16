import React from "react";
import CountryPackageCategoryCard from "@/components/pages-components/packages/countryPackageCategoryCard/CountryPackageCategoryCard";
import { Root } from "@/types/packageCategoriesCountryTypes";
import { Metadata } from "next";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import CardLoader from "@/components/common/cardLoader/CardLoader";
import Script from "next/script";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; packageTypeSlug: string }>;
}): Promise<Metadata> {
  const { lang, packageTypeSlug } = await params;
  const { data } = await getSeoData(packageTypeSlug);

  const seo = data.seo;

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/packages/${packageTypeSlug}`;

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

async function getSeoData(slug?: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/package-types/${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) notFound();
  const data = res.json();
  return data;
}
const getCountries = async (slug?: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/countries?hasPackages=true&packageType=${slug}`,
      { cache: "no-store" }
    );
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    const countries = (await response.json()) as Root;
    return countries;
  } catch {
    console.error("Error fetching categories");
  }
};

export default async function PackageTypeCountries({
  params,
}: {
  params: Promise<{ lang: string; packageTypeSlug: string }>;
}) {
  const resolvedLang = (await params).lang;

  const resolvedId = (await params).packageTypeSlug;
  const { data } = await getSeoData(resolvedId);
  console.log(data);

  const response = await getCountries(resolvedId);

  const isEnglish = resolvedLang === "en";
  const countries = response?.data?.countries || [];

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
            name: isEnglish ? "Packages" : "باقات السياحية",
            item: `https://www.almounafies.com/${
              isEnglish ? "en" : "ar"
            }/packages`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: resolvedId,
            item: `https://www.almounafies.com/${
              isEnglish ? "en" : "ar"
            }/packages/${resolvedId}`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: isEnglish
          ? `Countries in ${resolvedId}`
          : `البلدان في ${resolvedId}`,
        url: `https://www.almounafies.com/${
          isEnglish ? "en" : "ar"
        }/packages/${resolvedId}`,
        numberOfItems: countries.length,
        itemListElement: countries.map((country, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TouristDestination",
            name: isEnglish ? country.name : country.nameAr,
            description: isEnglish
              ? country.description
              : country.descriptionAr,
            url: `https://www.almounafies.com/${
              isEnglish ? "en" : "ar"
            }/packages/${resolvedId}#${country._id}`,
            ...(country.images?.coverImage?.url && {
              image: country.images.coverImage.url,
            }),
          },
        })),
      },
    ],
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-container">
        <div className="container mx-auto ">
          <Breadcrumb
            lang={resolvedLang}
            items={[
              {
                label: "Packages Types",
                labelAr: "نوع الباقات",
                href: `/packages`,
              },
              {
                label: "Countries",
                labelAr: "البلدان",
                isActive: true,
              },
            ]}
          />
        </div>
      </div>
      <div className="min-h-screen text-center container mx-auto px-4 md:px-0 py-11">
     
        <div className="text-center flex flex-col gap-4 md:mb-16 mb-4 container mx-auto">
          <h1 className="text-2xl md:text-5xl font-bold text-[#102e4f]  ">
            {resolvedLang === "en" ? data?.name : data?.nameAr}
          </h1>
          <h2 className="text-sm md:text-lg text-gray-600  mx-auto leading-relaxed">
            {resolvedLang === "en" ? data?.description : data?.descriptionAr}
          </h2>
        </div>
        <div className="content grid grid-cols-1 md:grid-cols-2 gap-4">
          {response?.data.countries.map((country) => (
            <CountryPackageCategoryCard
              packagesSlugUrl={resolvedId}
              key={country._id}
              country={country}
              resolvedLang={resolvedLang}
            />
          ))}
          {response?.data.countries.length === 0 &&
            Array.from({ length: 2 }).map((_, index) => (
              <CardLoader key={index} />
            ))}
        </div>
        <Script
          id="countries-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </div>
    </>
  );
}
