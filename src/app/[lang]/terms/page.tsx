import { email, phoneNumber } from "@/helpers/globalData/getGlobalData";
import Script from "next/script";
import React from "react";
import { Metadata } from "next";
import { Globe, MailIcon, PhoneCallIcon } from "lucide-react";

async function fetchSeoPage(pageKey: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/${pageKey}`, {
    cache: "no-store",
  });

  const data = await res.json();
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  const seo = await fetchSeoPage("terms-and-conditions");
  const isEnglish = lang === "en";
  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = title;
  const ogDescription = description;
  const ogImage = seo.ogImage ?? "https://www.almounafies.com/og-default.jpg";

  const canonicalUrl = `https://www.almounafies.com/${lang}/terms`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/terms`,
        ar: `https://www.almounafies.com/ar/terms`,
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

export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: currentLang } = await params;
  const isArabic = currentLang === "ar";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: isArabic
          ? "الشروط والأحكام – المنافس"
          : "Terms and Conditions – Almounafies",
        description: isArabic
          ? "مرحباً بك في المنافس، وجهتك الموثوقة للحجوزات السياحية عبر الإنترنت. باستخدام الموقع، فإنك توافق على الالتزام بالشروط والأحكام المحددة."
          : "Welcome to Almounafies, your trusted destination for online travel bookings. By using the website, you agree to be bound by the specified Terms and Conditions.",
        inLanguage: isArabic ? "ar" : "en",
        url: `https://www.almounafies.com/${
          isArabic ? "ar" : "en"
        }/terms-and-conditions`,
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: isArabic ? "الرئيسية" : "Home",
              item: isArabic
                ? "https://www.almounafies.com/ar"
                : "https://www.almounafies.com/en",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: isArabic ? "الشروط والأحكام" : "Terms and Conditions",
              item: `https://www.almounafies.com/${
                isArabic ? "ar" : "en"
              }/terms`,
            },
          ],
        },
        author: {
          "@type": "Organization",
          name: "Almounafies",
          url: "https://www.almounafies.com",
          email: email,
          telephone: phoneNumber,
        },
        publisher: {
          "@type": "Organization",
          name: "Almounafies",
          logo: {
            "@type": "ImageObject",
            url: "https://www.almounafies.com/logo.png",
          },
        },
        mainEntity: {
          "@type": "LegalService",
          name: isArabic ? "الشروط والأحكام" : "Terms and Conditions",
          url: `https://www.almounafies.com/${
            isArabic ? "ar" : "en"
          }/terms`,
        },
      },
    ],
  };

  return (
    <>
      <Script
        type="application/ld+json"
        id="terms-schema"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container mx-auto bg-white p-8 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {isArabic ? "الشروط والأحكام –" : "Terms and Conditions –"}{" "}
            <a
              href="https://www.almounafies.com"
              target="_blank"
              rel="noopener"
              className="text-[var(--primary-color)] hover:text-[var(--secondary-color)] transition-all duration-300 hover:underline  cursor-pointer"
            >
              {isArabic ? "المنافس" : "Almounafies"}
            </a>
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            {isArabic
              ? "مرحباً بك في المنافس، وجهتك الموثوقة للحجوزات السياحية عبر الإنترنت في الخليج وحول العالم. باستخدام موقعنا الإلكتروني أو تطبيقاتنا المحمولة أو أي من خدماتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية قبل إجراء أي حجز."
              : "Welcome to Almounafies, your trusted destination for online travel and tourism bookings across the Gulf and worldwide. By using our website, mobile applications, or any of our services, you agree to be bound by the following Terms and Conditions. Please read them carefully before making any booking."}
          </p>
        </div>

        <hr className="border-t-1 border-gray-300 mb-8" />

        {/* Section 1: Acceptance of Terms */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              1
            </span>
            {isArabic ? "قبول الشروط" : "Acceptance of Terms"}
          </h3>
          <p className="text-gray-700 leading-relaxed indent-8">
            {isArabic
              ? "من خلال الوصول إلى المنافس، فإنك تقر بأنك قد قرأت وفهمت ووافقت على هذه الشروط والأحكام. إذا كنت لا توافق، يرجى التوقف عن استخدام الموقع."
              : "By accessing Almounafies, you acknowledge that you have read, understood, and agreed to these Terms and Conditions. If you do not agree, please discontinue using the website."}
          </p>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 2: Services Provided */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className=" bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              2
            </span>
            {isArabic ? "الخدمات المقدمة" : "Services Provided"}
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>{isArabic ? "المنافس" : "Almounafies"}</strong>{" "}
            {isArabic
              ? "يقدم مجموعة واسعة من خدمات السفر والسياحة، بما في ذلك:"
              : "offers a wide range of travel and tourism services, including:"}
          </p>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed flex items-start gap-2 ">
              <span className="text-[var(--primary-color)]  ">•</span>
              {isArabic
                ? "حجوزات الرحلات الجوية مع مئات شركات الطيران العالمية."
                : "Flight bookings with hundreds of international airlines."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)]  ">•</span>
              {isArabic
                ? "حجوزات الفنادق والشقق المفروشة حول العالم."
                : "Hotel and furnished apartment reservations worldwide."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)]  ">•</span>
              {isArabic
                ? "باقات العطلات والرحلات المنظمة."
                : "Vacation packages and organized tours."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)]  ">•</span>
              {isArabic
                ? "تأجير السيارات وخدمات النقل."
                : "Car rentals and transportation services."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)]  ">•</span>
              {isArabic
                ? "الأنشطة السياحية والحلول السياحية الشاملة."
                : "Tourist activities and comprehensive travel solutions."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 3: User Responsibilities */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className=" bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              3
            </span>
            {isArabic ? "مسؤوليات المستخدم" : "User Responsibilities"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)] ">•</span>
              {isArabic
                ? "تقديم معلومات دقيقة ومحدثة عند إجراء الحجز."
                : "Provide accurate and up-to-date information when making a booking."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)] ">•</span>
              {isArabic
                ? "استخدام الموقع لأغراض قانونية فقط."
                : "Use the website for lawful purposes only."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)]  gap-2">•</span>
              {isArabic
                ? "تجنب أي محاولة لاختراق أو إساءة استخدام أو تعطيل الموقع."
                : "Avoid any attempt to hack, misuse, or disrupt the website."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 4: Prices and Payments */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className=" bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              4
            </span>
            {isArabic ? "الأسعار والمدفوعات" : "Prices and Payments"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)]">•</span>
              {isArabic
                ? "جميع الأسعار المعروضة تشمل الضرائب ما لم يُذكر خلاف ذلك."
                : "All displayed prices include taxes unless stated otherwise."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)]">•</span>
              {isArabic
                ? "تتم معالجة المدفوعات من خلال طرق دفع آمنة وموثوقة عبر الإنترنت."
                : "Payments are processed through secure and trusted online payment methods."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)]">•</span>
              {isArabic
                ? "قد تختلف الأسعار تبعاً للتوفر وسياسات المورد."
                : "Prices may vary depending on availability and supplier policies."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 5: Cancellation and Refund Policy */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className=" bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              5
            </span>
            {isArabic
              ? "سياسة الإلغاء والاسترداد"
              : "Cancellation and Refund Policy"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)] ">•</span>
              {isArabic
                ? "جميع الحجوزات تخضع لسياسات شركات الطيران أو الفنادق أو المورد."
                : "All bookings are subject to airline, hotel, or supplier policies."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)] ">•</span>
              {isArabic
                ? "قد تنطبق رسوم الإلغاء أو التعديل بناءً على قواعد التعرفة."
                : "Cancellation or modification fees may apply based on fare rules."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)] ">•</span>
              {isArabic
                ? "سيتم معالجة استرداد الأموال من خلال طريقة الدفع الأصلية المستخدمة."
                : "Refunds will be processed through the original payment method used."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 6: Intellectual Property Rights */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className=" bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              6
            </span>
            {isArabic ? "حقوق الملكية الفكرية" : "Intellectual Property Rights"}
          </h3>
          <p className="text-gray-700 leading-relaxed indent-8">
            {isArabic
              ? "جميع محتويات الموقع (النصوص والتصميم وعلامة المنافس التجارية) محمية بموجب حقوق الملكية الفكرية ولا يجوز استخدامها دون موافقة كتابية مسبقة."
              : "All website content (text, design, and the Almounafies trademark) is protected under intellectual property rights and may not be used without prior written consent."}
          </p>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 7: Limitation of Liability */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className=" bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              7
            </span>
            {isArabic ? "حدود المسؤولية" : "Limitation of Liability"}
          </h3>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)] mr-2">•</span>
              <strong>{isArabic ? "المنافس" : "Almounafies"}</strong>{" "}
              {isArabic
                ? "غير مسؤول عن الأخطاء الناتجة عن معلومات غير دقيقة مقدمة من المستخدم."
                : "is not responsible for errors resulting from inaccurate information provided by the user."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)] ">•</span>
              <strong>{isArabic ? "المنافس" : "Almounafies"}</strong>{" "}
              {isArabic
                ? "غير مسؤول عن التأخير أو الإلغاءات الناتجة عن شركات الطيران أو الفنادق."
                : "is not liable for delays or cancellations caused by airlines or hotels."}
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="text-[var(--primary-color)] ">•</span>
              {isArabic
                ? "يتم استخدام الخدمات على مسؤولية العميل الخاصة."
                : "Services are used at the customer's own responsibility."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 8: Amendments to Terms */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className=" bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              8
            </span>
            {isArabic ? "تعديل الشروط" : "Amendments to Terms"}
          </h3>
          <p className="text-gray-700 leading-relaxed indent-8">
            <strong>{isArabic ? "المنافس" : "Almounafies"}</strong>{" "}
            {isArabic
              ? "يحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم نشر التحديثات على الموقع، والاستخدام المستمر يشكل قبولاً للتغييرات."
              : "reserves the right to amend these Terms and Conditions at any time. Updates will be posted on the website, and continued use constitutes acceptance of the changes."}
          </p>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        {/* Section 9: Contact Us */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className=" bg-[var(--secondary-color)] text-white rounded-full w-8 h-8 flex items-center justify-center text-sm  ">
              9
            </span>
            {isArabic ? "اتصل بنا" : "Contact Us"}
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            {isArabic
              ? "للاستفسارات أو الدعم، يمكنك الوصول إلينا عبر:"
              : "For inquiries or support, you can reach us via:"}
          </p>
          <ul className="list-none space-y-3 ml-8">
            <li className="text-gray-700 leading-relaxed flex items-start gap-1">
              <span className="text-2xl  "><MailIcon/></span>
              <div>
                <span className="font-medium">
                  {isArabic ? "البريد الإلكتروني:" : "Email:"}
                </span>{" "}
                <a
                  href="mailto:Info@almounafis.com"
                  className="text-blue-600 hover:text-blue-800 underline cursor-pointer"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {email}
                </a>
              </div>
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-1">
              <span className="text-2xl  "><PhoneCallIcon/></span>
              <div>
                <span className="font-medium">
                  {isArabic ? "الهاتف:" : "Phone:"}
                </span>
                <strong>{phoneNumber}</strong>
              </div>
            </li>
            <li className="text-gray-700 leading-relaxed flex items-start gap-1">
              <span className="text-2xl  "><Globe/></span>
              {isArabic
                ? "من خلال نموذج الاتصال على موقعنا."
                : "Through the contact form on our website."}
            </li>
          </ul>
        </div>

        <hr className="border-t border-gray-300 mb-8" />

        {/* Footer Section */}
        <div className="text-center border rounded-2xl border-[var(--primary-color)]/10 hover:border-[var(--primary-color)]/20]  transition-all duration-300 transform  p-8 shadow-lg">
          <p className="text-xl font-bold text-gray-800">
            <strong>
              {isArabic
                ? "المنافس... السفر أسهل، الرحلات أفضل"
                : "Almounafies… Travel Made Easier, Journeys Made Better"}
            </strong>{" "}
          </p>
          <p className="text-lg font-medium text-[var(--secondary-color)]">
            <strong>
              {isArabic ? "المنافس للمنافس" : "Almounafies for Almounafies"}
            </strong>
          </p>
        </div>
      </div>
    </>
  );
}
