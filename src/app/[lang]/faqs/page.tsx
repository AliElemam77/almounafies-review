import React from "react";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import { Metadata } from "next";
import FaqClient from "@/components/pages-components/faq/faqClient/FaqClient";
import { FAQ } from "@/types/faqTypes";
import Script from "next/script";

async function getSeoData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/faq`,
    { cache: "no-store" }
  );
  const data = res.json();
  return data;
}
async function getFAQs() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/faqs`, {
    cache: "no-store",
  });
  const data = res.json();
  return data;
}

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
  const canonicalUrl =`https://www.almounafies.com/${lang}/faqs`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: "https://www.almounafies.com/en/faqs",
        ar: "https://www.almounafies.com/ar/faqs",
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

export default async function Faq({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const currentLang = lang;
  const { data: seoPage } = await getSeoData();
  const { data: faqs } = await getFAQs();
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs?.map((faq: FAQ) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen">
      <Script
        type="application/ld+json"
        id="countries-list"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="breadcrumb-container">
        <div className="container mx-auto">
          <Breadcrumb
            lang={lang}
            items={[
              { label: "FAQ", labelAr: "الاسئلة الشائعة", isActive: true },
            ]}
          />
        </div>
      </div>
      <div className="mt-5">
        <div className="mt-5">
          <div className="text-center md:mb-16 mb-4 container mx-auto">
            <h1 className="text-2xl md:text-5xl font-bold text-[#102e4f]  ">
              {currentLang === "en"
                ? seoPage?.header?.header_Title
                : seoPage?.header?.header_TitleAr}
            </h1>
            <h3 className="text-sm md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {currentLang === "en"
                ? seoPage?.header?.header_Description
                : seoPage?.header?.header_DescriptionAr}
            </h3>
          </div>
        </div>
      </div>
      <div>
        <FaqClient lang={lang} />
      </div>
    </div>
  );
}
