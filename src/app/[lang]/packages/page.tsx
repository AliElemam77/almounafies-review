import React from "react";
import PackageCard from "../../../components/pages-components/packages/packageCard/PackageCard";
import { Root } from "@/types/packageCategoriesTypes";
import type { PackageCategory as PackageCategoryType } from "@/types/packageCategoriesTypes";
import { Metadata } from "next";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import CardLoader from "@/components/common/cardLoader/CardLoader";
import Head from "next/head";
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
  const canonicalUrl = `https://www.almounafies.com/${lang}/packages`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/packages`,
        ar: `https://www.almounafies.com/ar/packages`,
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
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/packages`,
    { cache: "no-store" }
  );
  const data = res.json();
  return data;
}
const getCategories = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/package-types`,
      { cache: "no-store" }
    );
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    const categories: Root = await response.json();
    return categories;
  } catch {
    console.error("Error fetching categories");
  }
};

export default async function PackageCategory({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const response = await getCategories();
  const { data } = await getSeoData();
  const resolvedLang = (await params).lang;
  const isEnglish = resolvedLang === "en";
  const packageTypes: PackageCategoryType[] = response?.data || [];
  const baseUrl = "https://www.almounafies.com";
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isEnglish ? "Home" : "الرئيسية",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isEnglish ? "Packages" : "باقات السياحية",
        item: `${baseUrl}/${resolvedLang}/packages`,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: isEnglish ? "Packages" : "انواع الياقات السياحية",
    url: `${baseUrl}/${resolvedLang}/packages`,
    numberOfItems: packageTypes.length,
    itemListElement: packageTypes.map((cat, index: number) => ({
      "@type": "TouristTrip",
      position: index + 1,
      name: isEnglish ? cat.name : cat.nameAr,
      description: isEnglish ? cat.description : cat.descriptionAr,
      url: `${baseUrl}/${resolvedLang}/packages#${cat._id}`,
      image: cat.image?.url || undefined,
    })),
  };

  const offerCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: isEnglish ? "Packages" : "انواع الياقات السياحية",
    url: `${baseUrl}/${resolvedLang}/packages`,
    itemListElement: packageTypes.map((cat) => ({
      "@type": "OfferCatalog",
      name: isEnglish ? cat.name : cat.nameAr,
      description: isEnglish ? cat.description : cat.descriptionAr,
      url: `${baseUrl}/${resolvedLang}/packages#${cat._id}`,
      image: cat.image?.url || undefined,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "TouristTrip",
            name: isEnglish ? cat.name : cat.nameAr,
            description: isEnglish ? cat.description : cat.descriptionAr,
          },
        },
      ],
    })),
  };

  const travelAgencySchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: isEnglish ? "Almounafies" : "المنافس",
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    sameAs: [
      "https://facebook.com/almonafes",
      "https://instagram.com/almonafes",
      "https://twitter.com/almonafes",
      "https://linkedin.com/company/almonafes",
      "https://youtube.com/almonafes",
      "https://tiktok.com/@almonafes",
    ],
    makesOffer: offerCatalogSchema,
  };

  const allSchemas = [
    breadcrumbSchema,
    itemListSchema,
    offerCatalogSchema,
    travelAgencySchema,
  ];
  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(allSchemas) }}
        />
      </Head>
      {/* Breadcrumb */}
      <div className="breadcrumb-container">
        <div className="container mx-auto ">
          <Breadcrumb
            lang={resolvedLang}
            items={[
              {
                label: "Packages Types",
                labelAr: "الباقات النوعية",
                isActive: true,
                href: `/${resolvedLang}/packages`,
              },
            ]}
          />
        </div>
      </div>

      <div className="min-h-screen mx-auto container px-4 md:px-0 py-11">
     

        <div className="text-center flex flex-col gap-4 md:mb-16 mb-4 container mx-auto">
          <h1 className="text-2xl md:text-5xl font-bold text-[#102e4f]  ">
            {resolvedLang === "en"
              ? data.header.header_Title
              : data.header.header_TitleAr}
          </h1>
          <h3 className="text-sm md:text-lg text-gray-600  mx-auto leading-relaxed">
            {resolvedLang === "en"
              ? data.header?.header_Description
              : data.header?.header_DescriptionAr}
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2  gap-4  justify-center items-center">
          {response?.data.map((category) => (
            <PackageCard
              key={category._id}
              pkg={category}
              lang={resolvedLang}
            />
          ))}
          {response?.data.length === 0 &&
            Array.from({ length: 2 }).map((_, index) => (
              <CardLoader key={index} />
            ))}
        </div>
      </div>
      <Script
        id="package-types-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(allSchemas) }}
      />
    </>
  );
}
