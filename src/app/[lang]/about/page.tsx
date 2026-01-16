// import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import AboutValues from "@/components/pages-components/about/values/AboutValues";
import AboutStory from "@/components/pages-components/about/story/AboutStory";
import AboutStats from "@/components/pages-components/about/stats/AboutStats";
import AboutCTA from "@/components/pages-components/about/CTA/AboutCTA";
// import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import { Metadata } from "next";
import Script from "next/script";
import { Root } from "@/types/globalTypes";
// import { AboutResponse } from "@/types/aboutTypes";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowLeft } from "lucide-react";

// const masseges = [
//   {
//     id: "hero",
//     textAr: "من نحن؟",
//     textEn: "About Us",
//     route: "/about",
//     sectionId: "hero",
//   },
//   {
//     id: "stats",
//     textAr: "إنجازاتنا",
//     textEn: "Our Achievements",
//     route: "/about",
//     sectionId: "stats",
//   },
//   {
//     id: "story",
//     textAr: "قصتنا",
//     textEn: "Our Story",
//     route: "/about",
//     sectionId: "story",
//   },
//   {
//     id: "values",
//     textAr: "قيمنا",
//     textEn: "Our Values",
//     route: "/about",
//     sectionId: "values",
//   },

//   {
//     id: "cta",
//     textAr: "تواصل معنا",
//     textEn: "Contact Us",
//     route: "/about",
//     sectionId: "cta",
//   },
// ];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { data } = await getAboutData();
  const seo = { ...data };

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/about`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/about`,
        ar: `https://www.almounafies.com/ar/about`,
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

async function getAboutData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/about`,
    { next: { revalidate: 3600 } }
  );
  const data = await res.json();
  return data;
}
export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  // const data = (await getAboutData()) as AboutResponse;

  const resolvedParams = await params;
  const currentLang = resolvedParams.lang.toLowerCase();

  const resGlobalSetting = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/global-settings`,
    {
      next: { revalidate: 3600 },
    }
  );

  const globalSettingsRes: Root = await resGlobalSetting.json();
  const globalSettings = globalSettingsRes?.data;
  const { primaryPhone, primaryEmail, primaryAddress } = globalSettings || {
    primaryPhone: " ",
    primaryEmail: " ",
    primaryAddress: " ",
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Almonafies Travel & Tourism",
    url: "https://www.almounafies.com",
    logo: "https://www.almounafies.com/logo.png",
    contactPoint: [
      primaryPhone && {
        "@type": "ContactPoint",
        telephone: primaryPhone?.number,
        contactType: "customer service",
        areaServed: "SA",
        availableLanguage: ["Arabic", "English"],
      },
      primaryEmail && {
        "@type": "ContactPoint",
        email: primaryEmail?.email,
        contactType: "customer service",
        areaServed: "UAE",
        availableLanguage: ["Arabic", "English"],
      },
      globalSettings?.primaryWhatsApp && {
        "@type": "ContactPoint",
        telephone: globalSettings?.primaryWhatsApp?.number,
        contactType: "customer support (WhatsApp)",
        areaServed: "UAE",
        availableLanguage: ["Arabic", "English"],
      },
    ].filter(Boolean),
    address: primaryAddress && {
      "@type": "PostalAddress",
      streetAddress: primaryAddress?.street,
      addressLocality: primaryAddress?.city,
      postalCode: primaryAddress?.postalCode,
      addressCountry: primaryAddress?.country,
    },
  };

  return (
    <>
      <Script
        type="application/ld+json"
        id="about-schema"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      {/* Statistics Section */}
      <AboutStory lang={currentLang} />
      {/* Our Story Section */}
      <AboutStats lang={currentLang} />
      {/* Values Section */}
      <AboutValues lang={currentLang} />
      {/* CTA Section */}
      <AboutCTA lang={currentLang} />
    </>
  );
}
