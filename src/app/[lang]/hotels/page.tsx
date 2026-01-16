import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import CardLoader from "@/components/common/cardLoader/CardLoader";
import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import CommonHeader from "@/components/common/header/CommonHeader";
import HotelCard from "@/components/pages-components/hotels/hotelCard/HotelCard";
import { Hotel, Root } from "@/types/hotelsTypes";
import HotelFilters from "@/components/pages-components/hotels/hotelFilter/HotelFilter";
import { Metadata } from "next";
import Script from "next/script";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { data } = await getSeoData();
  const seo = { ...data };

  const isEnglish = lang === "en";

  const title = isEnglish ? seo?.metaTitle : seo?.metaTitleAr;
  const description =  isEnglish ? seo?.metaDescription : seo?.metaDescriptionAr;
  const keywords = isEnglish ? seo?.keywords : seo?.keywordsAr;
  const ogTitle =  seo?.ogTitle;
  const ogDescription = seo?.ogDescription;
  const ogImage = seo?.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}/hotels`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en/hotels`,
        ar: `https://www.almounafies.com/ar/hotels`,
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
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/hotels`,
    { cache: "no-store" }
  );
  const data = await res.json();
  return data;
}

const messages = [
  {
    id: "hotels",
    textAr: "فنادقنا",
    textEn: "Hotels",
    route: "/hotels",
    sectionId: "hotels",
  },
];

async function getHotels(
  page: number = 1,
  sort?: string,
  order?: "asc" | "desc",
  continent?: string
) {
  let url = `${process.env.NEXT_PUBLIC_API_URL}/api/hotels?page=${page}&limit=0`;
  if (sort) url += `&sort=${sort}&order=${order ?? "asc"}`;
  if (continent) url += `&continent=${continent}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch hotels");
  const data: Root = await res.json();
  return data;
}

export default async function HotelsPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{
    page?: string;
    sort?: string;
    order?: string;
    continent?: string;
  }>;
}) {
  const lang = (await params).lang.toLowerCase();
  const currentPage = Number((await searchParams).page) || 1;
  const sort = (await searchParams).sort || "name";
  const order = ((await searchParams).order as "asc" | "desc") || "asc";
  const continent = (await searchParams).continent || "";

  const { data } = await getHotels(currentPage, sort, order, continent);

  const { data: seoPage } = await getSeoData();
  const { hotels } = data;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: lang == "en" ? seoPage?.metaTitle : seoPage?.metaTitleAr,
        description:
          lang == "en" ? seoPage?.metaDescription : seoPage?.metaDescriptionAr,
        url: `https://www.almounafies.com/${lang}/hotels`,
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: lang == "en" ? "Home" : "الرئيسية",
              item:
                lang == "en"
                  ? "https://www.almounafies.com/en"
                  : "https://www.almounafies.com/ar",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: lang == "en" ? "Hotels" : "الفنادق",
              item: `https://www.almounafies.com/${lang}/hotels`,
            },
          ],
        },
        mainEntity: {
          "@type": "ItemList",
          name: lang == "en" ? "Hotels List" : "قائمة الفنادق",
          itemListElement: hotels.map((hotel: Hotel, index: number) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `https://www.almounafies.com/${lang}/hotels/${hotel?.seo?.slugUrl}`,
            name: lang == "en" ? hotel?.name : hotel?.nameAr,
          })),
        },
      },
    ],
  };

  return (
    <div className="min-h-screen mb-10">
      {/* breadcrumb */}
      <div className="breadcrumb-container">
        <div className="container mx-auto">
          <Breadcrumb
            lang={lang}
            items={[{ label: "Hotels", labelAr: "فنادقنا", isActive: true }]}
          />
        </div>
      </div>

      {/* hero */}
      <CustomHeroSection
        lang={lang}
        descriptionAr={seoPage?.hero.hero_DescriptionAr}
        descriptionEN={seoPage?.hero.hero_Description}
        isShowButton={false}
        textButtonEn="Book Now"
        textButtonAr="احجز الآن"
        messages={messages}
        titleEn={seoPage?.hero.hero_Title}
        titleAr={seoPage?.hero.hero_TitleAr}
      />

      <div id="hotels">
        <CommonHeader
          lang={lang}
          titleEn={seoPage?.header.header_Title}
          titleAr={seoPage?.header.header_TitleAr}
          descriptionEN={seoPage?.header.header_Description}
          descriptionAr={seoPage?.header.header_DescriptionAr}
        />

        {/* Filters */}
        <div className="container mx-auto mb-6">
          <HotelFilters
            lang={lang}
            sort={sort}
            order={order}
            continent={continent}
          />
        </div>

        <div className="container mx-auto" id="hotels-list">
          {hotels.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <CardLoader key={index} />
              ))}
            </div>
          ) : (
            <>
              {/* hotels grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 md:px-0">
                {hotels.map((hotel) => (
                  <HotelCard lang={lang} key={hotel._id} hotelData={hotel} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      <Script
        id="hotels-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
