import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import CardLoader from "@/components/common/cardLoader/CardLoader";
import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import CommonHeader from "@/components/common/header/CommonHeader";
import { ServiceCard } from "@/components/pages-components/services/serviceCard";
import ServiceModal from "@/components/pages-components/services/servicesModal";
import { Root } from "@/types/servicesType";
import { Metadata } from "next";
import Script from "next/script";
import React from "react";
const messages = [
  {
    id: "our-tours",
    textAr: "خدماتنا",
    textEn: "Our Services",
    route: "/",
    sectionId: "services",
  },
];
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
  const keywords = isEnglish ? seo.keywordsAr : seo.keywords;
  const ogTitle = isEnglish ? seo.ogTitle : seo.ogTitle;
  const ogDescription = isEnglish ? seo.ogDescription : seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/services`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/services`,
        ar: `https://www.almounafies.com/ar/services`,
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

async function getSeoData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/services`,
    { cache: "no-store" }
  );
  const data = res.json();
  return data;
}
async function fetchServicesData() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/services`,
      { cache: "no-store" }
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const services = (await response.json()) as Root;
    return services.data;
  } catch (error) {
    console.error("Error fetching services data:", error);
    return [];
  }
}

export default async function page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const data = await fetchServicesData();
  const seoData = await getSeoData();

  const services = [...data];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: lang === "en" ? "services" : "خدماتنا",
        description:
          lang === "en"
            ? "A page containing all available tourism services such as car rental, international driving, shipping, and more."
            : "صفحة تحتوي على جميع الخدمات السياحية المتوفرة مثل تأجير السيارات، القيادة الدولية، الشحن وغيرها.",
        url: `https://www.almounafies.com/${lang}/services`,
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: lang === "en" ? "Home" : "الصفحة الرئيسية",
              item:
                lang === "en"
                  ? "https://www.almounafies.com/en"
                  : "https://www.almounafies.com/ar",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: lang === "en" ? "Services" : "خدماتنا",
              item: `https://www.almounafies.com/${lang}/services`,
            },
          ],
        },
        mainEntity: {
          "@type": "ItemList",
          name: lang === "en" ? "Services List" : "قائمة الخدمات",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: lang === "en" ? service.name : service.nameAr,
            description: lang === "en" ? service.summary : service.summaryAr,
            image: service.icon?.url || undefined,
            provider: {
              "@type": "Organization",
              name: "Almounafies",
              url: "https://www.almounafies.com/",
            },
            ...(service.phoneNum && { telephone: service.phoneNum }),
          })),
        },
      },
    ],
  };

  return (
    <>
      <Script
        id="services-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="breadcrumb-container">
        <div className="container mx-auto ">
          <Breadcrumb
            lang={lang}
            items={[
              {
                label: "Services",
                labelAr: "خدماتنا",
                isActive: true,
              },
            ]}
          />
        </div>
      </div>
      <CustomHeroSection
        lang={lang}
        messages={messages}
        isShowButton={false}
        titleEn={seoData.data.hero.hero_Title}
        titleAr={seoData.data.hero.hero_TitleAr}
        descriptionEN={seoData.data.hero.hero_Description}
        descriptionAr={seoData.data.hero.hero_DescriptionAr}
      />
      <div
        id="services"
        className="min-h-screen container mx-auto px-4 md:px-0"
      >
        <CommonHeader
          lang={lang}
          titleEn={seoData.data.header.header_Title}
          titleAr={seoData.data.header.header_TitleAr}
          descriptionEN={seoData.data.header.header_Description}
          descriptionAr={seoData.data.header.header_DescriptionAr}
        />
        <div className="content grid grid-cols-2 md:grid-cols-4 justify-between gap-6 py-8">
          {/* Services Section */}
          {data.map((service) => (
            <ServiceModal
              lang={lang}
              key={service._id}
              className="w-full "
              service={service}
            >
              <ServiceCard lang={lang} key={service._id} service={service} />
            </ServiceModal>
          ))}
        </div>
        {data.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CardLoader />
            <CardLoader />
            <CardLoader />
          </div>
        )}
      </div>
    </>
  );
}
