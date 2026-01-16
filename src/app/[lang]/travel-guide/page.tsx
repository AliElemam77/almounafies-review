import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import CommonHeader from "@/components/common/header/CommonHeader";
import React from "react";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import { Root } from "@/types/countryTypes";
import CardLoader from "@/components/common/cardLoader/CardLoader";
import CountryCard from "@/components/pages-components/countries/CountryCard/CountryCards";
import CountryFilters from "@/components/pages-components/countries/CountryFilter/CountryFilter";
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
  const canonicalUrl = `https://www.almounafies.com/${lang}/travel-guide`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/travel-guide`,
        ar: `https://www.almounafies.com/ar/travel-guide`,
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
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/travel-guide`,
    { cache: "no-store" }
  );
  const data = res.json();
  return data;
}
const masseges = [
  {
    id: "travel-guide",
    textAr: "دليلك السياحي",
    textEn: "travel-guide",
    route: "/travel-guide",
    sectionId: "travel-guide",
  },
];

async function getCountries(
  continent?: string,
  sort?: string,
  order?: "asc" | "desc"
) {
  let url = `${process.env.NEXT_PUBLIC_API_URL}/api/countries?limit=${0}`;
  if (continent) url += `&continent=${continent}`;
  if (sort) url += `&sort=${sort}&order=${order ?? "asc"}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch countries");
  const data: Root = await res.json();
  return data;
}

export default async function Countries({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{
    page?: string;
    continent?: string;
    sort?: string;
    order?: string;
  }>;
}) {
  const resolvedLang = await params;
  const lang = resolvedLang.lang.toLowerCase();
  const resolvedSearchParams = await searchParams;
  const continent = resolvedSearchParams.continent || "";
  const sort = resolvedSearchParams.sort || "name";
  const order = (resolvedSearchParams.order as "asc" | "desc") || "asc";
  const { data, seoPage } = await getCountries(continent, sort, order);
  const { countries } = data;
  const isEnglish = lang == "en";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: isEnglish ? seoPage.metaTitle : seoPage.metaTitleAr,
        headline: isEnglish
          ? seoPage.hero.hero_Title
          : seoPage.hero.hero_TitleAr,
        description: isEnglish
          ? seoPage.metaDescription
          : seoPage.metaDescriptionAr,
        url: `https://www.almounafies.com/${lang}/${seoPage.slugUrl}`,
        inLanguage: isEnglish ? "en" : "ar",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://www.almounafies.com/${lang}/${seoPage.slugUrl}`,
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: isEnglish ? "Home" : "الصفحة الرئيسية",
              item: `https://www.almounafies.com/${lang}`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: isEnglish ? seoPage.pageName : seoPage.pageNameAr,
              item: `https://www.almounafies.com/${lang}/${seoPage.slugUrl}`,
            },
          ],
        },
        image: "https://www.almounafies.com/logo.png",
        author: {
          "@type": "Organization",
          name: "AlMounafies Travel",
          url: "https://www.almounafies.com",
        },
        publisher: {
          "@type": "Organization",
          name: "AlMounafies Travel",
          logo: {
            "@type": "ImageObject",
            url: "https://www.almounafies.com/logo.png",
          },
        },
      },
      {
        "@type": "ItemList",
        name: isEnglish ? "Tour Guide" : "الدليل السياحي",
        itemListElement: countries.map((country, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `https://www.almounafies.com/${lang}/travel-guide/${country.seo.slugUrl}`,
          name: isEnglish ? country.name : country.nameAr,
        })),
      },
    ],
  };

  return (
    <>
      <Script
        type="application/ld+json"
        id="countries-list"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* Breadcrumb */}
      <div className="breadcrumb-container bg-white">
        <div className="container mx-auto">
          <Breadcrumb
            lang={lang}
            items={[
              {
                label: "Tour Guide",
                labelAr: "دليلك السياحي",
                isActive: true,
              },
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <CustomHeroSection
        lang={lang}
        messages={masseges}
        textButtonAr=""
        textButtonEn=""
        isShowButton={false}
        titleEn={seoPage?.hero?.hero_Title}
        titleAr={seoPage?.hero?.hero_TitleAr}
        descriptionEN={seoPage?.hero?.hero_Description}
        descriptionAr={seoPage?.hero?.hero_DescriptionAr}
      />

      <div id="travel-guide">
        <CommonHeader
          lang={lang}
          titleEn={seoPage?.header?.header_Title}
          titleAr={seoPage?.header?.header_TitleAr}
          descriptionEN={seoPage?.header?.header_Description}
          descriptionAr={seoPage?.header?.header_DescriptionAr}
        />
        <div className="mx-auto px-4 md:px-0">
          <CountryFilters
            continent={continent}
            sort={sort}
            order={order}
            lang={lang}
          />
        </div>
        {/* Countries List */}
        <section id="travel-guide-list">
          <div className="container mx-auto w-full py-4 ">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center justify-center px-4 md:px-0">
              {countries.length === 0
                ? Array.from({ length: 3 }).map((_, idx) => (
                  <CardLoader key={idx} />
                ))
                : countries.map((country) => (
                  <CountryCard
                    key={country._id}
                    country={country}
                    lang={lang}
                  />
                ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
