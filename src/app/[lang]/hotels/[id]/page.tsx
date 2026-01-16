import HotelClientDetails from "@/components/pages-components/hotels/hotelClientDetails/HotelClientDetails";
import { Amenity } from "@/types/singleHotelTypes";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang, id } = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/hotels/${id as string}`,
    { cache: "no-store" }
  );

  const hotel = await res.json();
  const seo = hotel?.data?.seo || {};

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/hotels/${seo.slugUrl}`;

  return {
    title,
    description,
    keywords: keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/hotels/${seo.slugUrl}`,
        ar: `https://www.almounafies.com/ar/hotels/${seo.slugUrl}`,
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
      locale: isEnglish ? "en_Us" : "ar_AR",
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

export default async function HotelDetails({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const lang = resolvedParams.lang.toLowerCase();
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/hotels/${id}`,
    { cache: "no-store" }
  );
  const { data } = await res.json();

  if (!res.ok) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hotel",
        "@id": `https://www.almounafies.com/${lang}/hotels/${data?.seo?.slugUrl}`,
        name: lang == "en" ? data?.seo?.metaTitle : data?.seo?.metaTitleAr,
        description: data?.description,
        image: data?.images?.coverImage?.url,
        address: {
          "@type": "PostalAddress",
          streetAddress: data?.address,
          addressLocality: data?.city?.name,
          addressCountry: data?.country?.name,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: data?.city?.coordinates?.latitude,
          longitude: data?.city?.coordinates?.longitude,
        },
        telephone: data?.phone,
        email: data?.email,
        url: `https://www.almounafies.com/${lang}/hotels/${data?.seo?.slugUrl}`,
        priceRange: `${data?.priceRange?.currency} ${data?.priceRange?.min} - ${data?.priceRange?.max}`,
        amenityFeature: data?.amenities?.map((amenity: Amenity) => ({
          "@type": "LocationFeatureSpecification",
          name: lang === "ar" ? amenity.nameAr : amenity.name,
          value: true,
        })),
        numberOfRooms: data?.totalRooms,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: lang === "ar" ? "الرئيسية" : "Home",
            item:
              lang === "ar"
                ? "https://www.almounafies.com/ar"
                : "https://www.almounafies.com/en",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: lang === "ar" ? "الفنادق" : "Hotels",
            item: `https://www.almounafies.com/${lang}/hotels`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: lang === "ar" ? data?.nameAr : data?.name,
            item: `https://www.almounafies.com/${lang}/hotels/${data?.seo?.slugUrl}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="hotel-details-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <HotelClientDetails lang={lang} id={resolvedParams.id} />;
    </>
  );
}
