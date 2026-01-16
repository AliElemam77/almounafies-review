import {
  address,
  addressAr,
  email,
  phoneNumber,
} from "@/helpers/globalData/getGlobalData";
import { LocateFixedIcon, Mail, PhoneCall } from "lucide-react";
import Script from "next/script";
import React from "react";
import { Metadata } from "next";

async function fetchSeoPage(pageKey: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/${pageKey}`,
    { cache: "no-store" }
  );

  const json = await res.json();
  return json.data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  const seo = await fetchSeoPage("privacy-policy");

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;

  const canonicalUrl = `https://www.almounafies.com/${lang}/privacy`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/privacy`,
        ar: `https://www.almounafies.com/ar/privacy`,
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

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: currentLang } = await params;
  const isEnglish = currentLang === "en";
  const isArabic = currentLang === "ar";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: isEnglish
          ? "Privacy Policy – Almounafies"
          : "سياسة الخصوصية – المنافس",
        description: isEnglish
        ? "At Almounafies, we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and protect your information when using our website or services."
        : "في المنافس، نحترم خصوصيتكم ونلتزم بحماية بياناتكم الشخصية. توضح سياسة الخصوصية كيفية جمع واستخدام وحماية المعلومات عند استخدام الموقع أو الخدمات.",
        inLanguage: isEnglish ? "en" : "ar",
        url: `https://www.almounafies.com/${isEnglish ? "en" : "ar"}/privacy`,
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
              name: isEnglish ? "Privacy Policy" : "سياسة الخصوصية",
              item: `https://www.almounafies.com/${
                isEnglish ? "en" : "ar"
              }/privacy`,
            },
          ],
        },
        author: {
          "@type": "Organization",
          name: "Almounafies",
          url: "https://www.almounafies.com",
          email: email,
          telephone: phoneNumber,
          address: {
            "@type": "PostalAddress",
            streetAddress: isEnglish ? address : addressAr,
            addressLocality: "Cairo",
            addressCountry: "EG",
          },
        },
        publisher: {
          "@type": "Organization",
          name: "Almounafies",
          logo: {
            "@type": "ImageObject",
            url: "https://www.almounafies.com/logo.png",
          },
        },
      },
    ],
  };

  return (
    <>
      <div className="container mx-auto bg-white p-8 max-w-4xl">
        <Script
          type="application/ld+json"
          id="privacy-policy-schema"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {isArabic ? "سياسة الخصوصية –" : "Privacy Policy –"}{" "}
            <a
              href="https://www.almounafies.com"
              target="_blank"
              rel="noopener"
              className="text-[var(--primary-color)] hover:text-[var(--secondary-color)] transition-all duration-300 hover:underline cursor-pointer"
            >
              {isArabic ? "المنافس" : "Almounafies"}
            </a>
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            {isArabic
              ? "في المنافس، نحترم خصوصيتكم ونلتزم بحماية بياناتكم الشخصية. نحن نؤمن أن الثقة هي أساس علاقتنا مع عملائنا، ولذلك صممنا سياسة الخصوصية هذه لتوضح كيفية جمع واستخدام وحماية معلوماتكم عند استخدامكم لموقعنا أو خدماتنا."
              : "At Almounafies, we respect your privacy and are committed to protecting your personal data. We believe trust is the foundation of our relationship with our customers, so we designed this Privacy Policy to explain how we collect, use, and protect your information when using our website or services."}
          </p>
        </div>

        <hr className="border-t-1 border-gray-300 mb-8" />

        {/* Section 1: Information We Collect */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              1
            </span>
            {isArabic ? "المعلومات التي نقوم بجمعها" : "Information We Collect"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "معلومات شخصية مثل: الاسم، رقم الهاتف، البريد الإلكتروني."
                : "Personal information such as name, phone number, and email."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "بيانات الدفع عند إجراء الحجوزات عبر موقعنا."
                : "Payment details when making bookings on our website."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "بيانات التصفح مثل: نوع الجهاز، عنوان IP، نظام التشغيل."
                : "Browsing data such as device type, IP address, and operating system."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "تفضيلات السفر والوجهات المفضلة لديكم."
                : "Travel preferences and favorite destinations."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 2: How We Use Information */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              2
            </span>
            {isArabic ? "كيفية استخدام المعلومات" : "How We Use Information"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "تسهيل إجراءات الحجز والدفع الإلكتروني."
                : "Facilitate booking and online payments."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "تحسين تجربتكم عبر موقع المنافس."
                : "Improve your experience on Almounafies."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "تخصيص العروض بما يتناسب مع اهتماماتكم."
                : "Personalize offers and trips based on your interests."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "إرسال تنبيهات أو عروض خاصة عبر البريد أو الرسائل النصية."
                : "Send alerts, updates, or special offers via email or SMS."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "ضمان حماية وأمان عمليات الدفع."
                : "Ensure the security and safety of payment transactions."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 3: Data Protection */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              3
            </span>
            {isArabic ? "حماية البيانات" : "Data Protection"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "استخدام بروتوكولات SSL لتأمين الاتصالات."
                : "Use SSL protocols to secure communications."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "تشفير بيانات الدفع والمعاملات المالية."
                : "Encrypt payment and financial transactions."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "تقييد الوصول إلى بيانات العملاء على الموظفين المخولين فقط."
                : "Restrict customer data access to authorized staff only."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 4: Sharing Information */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              4
            </span>
            {isArabic ? "مشاركة المعلومات" : "Sharing Information"}
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            {isArabic
              ? "لا نقوم ببيع أو مشاركة بياناتكم الشخصية مع أي طرف ثالث إلا في الحالات التالية:"
              : "We do not sell or share your personal data with third parties except in the following cases:"}
          </p>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "إتمام عملية حجز عبر شركات الطيران أو الفنادق."
                : "Processing bookings with airlines or hotels."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "الامتثال للقوانين أو الإجراءات القانونية."
                : "Complying with laws or legal processes."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              • {isArabic ? "بموافقتكم المسبقة." : "With your prior consent."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 5: Cookies Policy */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              5
            </span>
            {isArabic
              ? "سياسة ملفات تعريف الارتباط (Cookies)"
              : "Cookies Policy"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "معرفة تفضيلاتكم السياحية."
                : "Understand your travel preferences."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "تقديم محتوى مخصص وعروض مناسبة."
                : "Deliver personalized content and offers."}
            </li>
            <li className="text-gray-700 leading-relaxed">
              •{" "}
              {isArabic
                ? "قياس وتحليل أداء الموقع."
                : "Measure and analyze website performance."}
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed mt-2 indent-8">
            {isArabic
              ? "يمكنكم التحكم في ملفات تعريف الارتباط من خلال إعدادات المتصفح."
              : "You can control cookies through your browser settings."}
          </p>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 6: Contact Us */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              6
            </span>
            {isArabic ? "التواصل معنا" : "Contact Us"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed flex items-center gap-1">
              <Mail /> {email}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-center gap-1">
              <PhoneCall /> {phoneNumber}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-center gap-1">
              <LocateFixedIcon /> {isArabic ? addressAr : address}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-300 mb-8" />

        {/* Footer Section */}
        <div className="text-center border rounded-2xl border-[var(--primary-color)]/10 hover:border-[var(--primary-color)]/20 transition-all duration-300 transform p-8 shadow-lg">
          <p className="text-xl font-bold text-gray-800">
            {isArabic
              ? "المنافس… سفرك أسهل، رحلتك أجمل "
              : "Almounafies… Travel Made Easier, Journeys Made Better "}
          </p>
          <p className="text-lg font-medium text-[var(--secondary-color)]">
            {isArabic ? "المنافس للمنافس" : "Almounafies for Almounafies"}
          </p>
        </div>
      </div>
    </>
  );
}
