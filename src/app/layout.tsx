import { El_Messiri } from "next/font/google";
import "./globals.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { LightboxProvider } from "@/contexts/LightboxContext";
import { ReduxProvider } from "@/redux/provider";
import { Metadata } from "next";
import Script from "next/script";
import "../helpers/removeConsole/removeConsole.ts";

async function getSeoData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/home`,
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
  const canonicalUrl = `https://www.almounafies.com/${seo.slugUrl}`;

  return {
    title,
    description,
    icons: {
      icon: "/favicon.ico",
    },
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
    other: {
      "p:domain_verify": "c10c920954cf8ee460a4ce2086d88341",
      "agd-partner-manual-verification": "",
    },
  };
}

const elMessiri = El_Messiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-el-messiri",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="ar">
      <body
        style={{ fontFamily: "'El Messiri', sans-serif" }}
        className={`min-h-screen flex flex-col relative ${elMessiri.variable}`}
      >
        <LightboxProvider>
          <div className="flex-1 flex flex-col justify-center w-full">
            <ReduxProvider>{children}</ReduxProvider>
          </div>
        </LightboxProvider>

        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-TMSW939V30`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TMSW939V30', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        {/* GTM Script */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-N68RFJZQ');`,
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N68RFJZQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      </body>
    </html>
  );
}
