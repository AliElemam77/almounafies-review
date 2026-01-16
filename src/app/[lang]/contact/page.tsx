import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import {
  address,
  addressAr,
  email,
  phoneNumber,
} from "@/helpers/globalData/getGlobalData";
import { ArrowRight, Mail, MapPin, PhoneCall } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import React from "react";

async function getSeoData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/contact`,
    { cache: "no-store" }
  );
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
  const canonicalUrl = " https://www.almounafies.com/${lang}/faq";

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: "https://www.almounafies.com/en/faq",
        ar: "https://www.almounafies.com/ar/faq",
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
const messages = [
  {
    id: "our-tours",
    textAr: "اتصل بنا",
    textEn: "Contact",
    route: "/",
    sectionId: "contact",
  },
];

export default async function page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedLang = await params;
  const currentLang = resolvedLang.lang.toLowerCase();
  const { data: contact } = await getSeoData();
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: currentLang === "en" ? "Contact Us" : "اتصل بنا",
        description:
          currentLang === "en"
            ? "Get in touch with us via email, phone or WhatsApp for support and information."
            : "تواصل معنا عبر البريد الإلكتروني، الهاتف أو واتساب للحصول على الدعم والمعلومات.",
        url: `https://www.almounafies.com/${currentLang}/contact`,
        inLanguage: currentLang === "en" ? "en" : "ar",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: `+${phoneNumber}`,
            contactType: "Customer Service",
            areaServed: "EG",
            availableLanguage: ["English", "Arabic"],
          },
          {
            "@type": "ContactPoint",
            email: email,
            contactType: "Customer Service",
            areaServed: "EG",
            availableLanguage: ["English", "Arabic"],
          },
          {
            "@type": "ContactPoint",
            contactType: "WhatsApp",
            url: `https://wa.me/${phoneNumber}`,
            areaServed: "EG",
            availableLanguage: ["English", "Arabic"],
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: currentLang === "en" ? address : addressAr,
          addressLocality: "Cairo",
          addressCountry: "EG",
        },
        publisher: {
          "@type": "Organization",
          name: "AlMounafies Travel",
          url: "https://www.almounafies.com",
          logo: {
            "@type": "ImageObject",
            url: "https://www.almounafies.com/logo.png",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: currentLang === "en" ? "Home" : "الرئيسية",
            item: `https://www.almounafies.com/${currentLang}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: currentLang === "en" ? "Contact Us" : "اتصل بنا",
            item: `https://www.almounafies.com/${currentLang}/contact`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        type="application/ld+json"
        id="contact-page-schema"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="min-h-screen">
        <CustomHeroSection
          isShowButton={false}
          textButtonEn="Book Now"
          textButtonAr="احجز الآن"
          messages={messages}
          lang={currentLang}
          titleEn={contact.hero.hero_Title}
          titleAr={contact.hero.hero_TitleAr}
          descriptionEN={contact.hero.hero_Description}
          descriptionAr={contact.hero.hero_DescriptionAr}
        />

        <div
          id="contact"
          className="mt-6 w-full grid grid-cols-1 lg:grid-cols-3 gap-6 container mx-auto px-4 md:px-0 items-start"
        >
          {/* Contact Form */}
          <div className="bg-gradient-to-tl from-white via-white   to-gray-200 rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 lg:col-span-2">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[var(--primary-color)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[var(--primary-color)] mb-2">
                {currentLang === "en" ? "Send Message" : "إرسال رسالة"}
              </h3>
              <p className="text-sm text-[var(--primary-color)]/80">
                {currentLang === "en"
                  ? "Get in touch with us via email"
                  : "تواصل معنا عبر البريد الإلكتروني"}
              </p>
            </div>

            {/* Form */}
            <form className="space-y-4">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {currentLang === "en" ? "Full Name" : "الاسم الكامل"}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary-color)] focus:border-transparent transition-all duration-300"
                  placeholder={
                    currentLang === "en" ? "Enter your name" : "أدخل اسمك"
                  }
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {currentLang === "en" ? "Phone Number" : "رقم الهاتف"}
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary-color)] focus:border-transparent transition-all duration-300"
                  placeholder={
                    currentLang === "en" ? "Enter your phone" : "أدخل رقم هاتفك"
                  }
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {currentLang === "en" ? "Message" : "الرسالة"}
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary-color)] focus:border-transparent transition-all duration-300 resize-none"
                  placeholder={
                    currentLang === "en"
                      ? "Write your message..."
                      : "اكتب رسالتك..."
                  }
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                className="w-full bg-[var(--primary-color)] hover:bg-[var(--primary-color)]/80 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>
                  {currentLang === "en" ? "Send Email" : "إرسال بريد إلكتروني"}
                </span>
              </button>
            </form>
          </div>
          <div className="flex flex-col gap-4 w-full">
            <div className="bg-gradient-to-tr flex flex-col gap-4 from-white via-white   to-gray-200 rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center ">
                <div className="mr-3">
                  <MapPin className="w-8 h-8 text-[var(--primary-color)]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 ">
                    {currentLang === "en" ? "Address" : "العنوان"}
                  </h3>
                  <p className="text-gray-600">
                    {currentLang === "en" ? address : addressAr}
                  </p>
                </div>
              </div>
              <div className="flex items-center ">
                <div className="mr-3">
                  <Mail className="w-8 h-8 text-[var(--primary-color)]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {currentLang === "en" ? "Email" : "البريد الإلكتروني"}
                  </h3>
                  <Link href={`mailto:${email}`} className="text-gray-600">
                    {email}
                  </Link>
                </div>
              </div>
              <div className="flex items-center ">
                <div className="mr-3">
                  <PhoneCall className="w-8 h-8 text-[var(--primary-color)]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {currentLang === "en" ? "Whatsapp" : "واتساب"}
                  </h3>
                  <Link
                    href={`https://wa.me/${phoneNumber}`}
                    className="text-gray-600"
                  >
                    {phoneNumber}
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br flex flex-col gap-4 from-white via-white   to-gray-200 rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
              {/* About Us */}
              <h3 className="text-lg font-semibold text-gray-800">
                {currentLang === "en"
                  ? "Know more about us"
                  : "معلومات عنا اكثر"}
              </h3>
              <Link href={`/${currentLang}/about`}>
                <div className="flex  gap-3">
                  <span className="text-[var(--primary-color)]">
                    <ArrowRight />
                  </span>
                  <span className="text-gray-600">
                    {currentLang === "en" ? "Read more" : "قراءة المزيد"}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
