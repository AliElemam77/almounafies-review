import WhatsAppButton from "@/components/common/whatsAppButton/WhatsAppButtons";
import { getGlobalSettings, phoneNumber } from "@/helpers/globalData/getGlobalData";
import { Data } from "@/types/globalTypes";
import Navbar from "@/components/layout/navbar/Navbar";
import Footer from "@/components/layout/footer/Footer";
import { Metadata, Viewport } from "next";
import CopyRights from "@/components/common/copyrights/CopyRights";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { data } = await getSeoData();
  const seo = { ...data };

  const isArabic = lang === "ar";

  const title = isArabic ? seo.metaTitleAr : seo.metaTitle;
  const description = isArabic ? seo.metaDescriptionAr : seo.metaDescription;
  const keywords = isArabic ? seo.keywordsAr : seo.keywords;
  const ogTitle = isArabic ? seo.ogTitle : seo.ogTitle;
  const ogDescription = isArabic ? seo.ogDescription : seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/${seo.slugUrl}`;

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

async function getSeoData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/home`,
    { cache: "no-store" }
  );
  const data = res.json();
  return data;
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { data } = (await getGlobalSettings()) as { data: Data };
  const { lang } = await params;
  return (
    <>
      <head>
        <meta name="agd-partner-manual-verification" />
      </head>
      <div
        lang={lang}
        dir={lang === "ar" ? "rtl" : "ltr"}
        className="flex flex-col min-h-screen"
      >

        <Navbar number={phoneNumber} lang={lang} />
        <main className="flex-1 flex flex-col justify-center w-full">
          {children}
        </main>
        <Footer
          lang={lang}
          footerContactInfo={data.contactInfo}
          description={data?.companyInfo?.description}
          descriptionAr={data?.companyInfo?.descriptionAr}
        />
        <CopyRights lang={lang} />
        <WhatsAppButton number={phoneNumber} />
      </div>
    </>
  );
}
