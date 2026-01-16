import { notFound } from "next/navigation";
import CountryDetailsClient from "@/components/pages-components/countries/countryDetails/CountryDetailsClient";
import { CountryDetails } from "@/types/countryDetailsTypes";
import { Metadata } from "next";
import Script from "next/script";

interface SingleCountryResponse {
  success: boolean;
  message: string;
  data: CountryDetails;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;

  const data = await getCountry(id);
  const seo = data.seo;

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/travel-guide/${seo.slugUrl}`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/travel-guide/${seo.slugUrl}`,
        ar: `https://www.almounafies.com/ar/travel-guide/${seo.slugUrl}`,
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
async function getCountry(id: string): Promise<CountryDetails> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries/${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    notFound();
  }

  const data = (await res.json()) as SingleCountryResponse;
  return data.data;
}

export default async function CountryDetailsPage({
  params,
}: {
  params: Promise<{ id: string; lang: string }>;
}) {
  const { id, lang } = await params;
  const country = await getCountry(id);
  const currentLang = lang.toLowerCase();
  const isEnglish = lang === "en";
  const seo = { ...country.seo };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristDestination",
        name: isEnglish
          ? seo.metaTitle ?? country.name
          : seo.metaTitleAr ?? country.nameAr,
        description: isEnglish ? seo.metaDescription : seo.metaDescriptionAr,
        url: `https://www.almounafies.com/${lang}/${seo.slugUrl}`,
        inLanguage: isEnglish ? "en" : "ar",
        image: country.images?.coverImage?.url || "",
        containedInPlace: {
          "@type": "Country",
          name: isEnglish ? country.name : country.nameAr,
          alternateName: country.code,
          continent: country.continent,
          currency: country.currency,
          language: country.language,
          url: `https://www.almounafies.com/${lang}/travel-guide/${country.seo.slugUrl}`,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://www.almounafies.com/${lang}/${seo.slugUrl}`,
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: isEnglish ? "Home" : "الرئيسية",
              item: `https://www.almounafies.com/${lang}`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: isEnglish ? "Tour Guide" : "الدليل السياحي",
              item: `https://www.almounafies.com/${lang}/travel-guide`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: isEnglish ? country.name : country.nameAr,
              item: `https://www.almounafies.com/${lang}/${seo.slugUrl}`,
            },
          ],
        },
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
    ],
  };

  return (
    <>
      <Script
        type="application/ld+json"
        id="country-details-schema"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <CountryDetailsClient country={country} lang={currentLang} />;
    </>
  );
}
