import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import OurTrips from "@/components/pages-components/home/ourTripsSection/OurTrips";
import Hotels from "../../components/pages-components/home/hotelsSection/HotelsSlider";
import OurConturies from "@/components/pages-components/home/ourConturiesSection/OurConturies";
import CommonHeader from "../../components/common/header/CommonHeader";
import { Metadata } from "next";
import ServicesSection from "@/components/pages-components/home/servicesSection/ServicesSection";
import Script from "next/script";
import Testimonials from "@/components/pages-components/home/testimonialsSection/Testimonials";

const masseges = [
  {
    id: "our-tours",
    textAr: "جولاتنا",
    textEn: "Our Tours",
    route: "/",
    sectionId: "our-tours",
  },
  {
    id: "our-hotels",
    textAr: "فنادقنا",
    textEn: "Hotels",
    route: "/hotels",
    sectionId: "our-hotels",
  },
  {
    id: "our-conturies",
    textAr: "وجهاتنا",
    textEn: "Our Conturies",
    route: "/",
    sectionId: "our-conturies",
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
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${lang}`;

  return {
    title,
    description,
    keywords: keywords?.split(","),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://www.almounafies.com/en`,
        ar: `https://www.almounafies.com/ar`,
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

async function getSeoData() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/home`,
    { cache: "no-store" }
  );
  const data = res.json();
  return data;
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang.toLowerCase();
  const { data } = await getSeoData();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        url: `https://www.almounafies.com/${lang}`,
        name: lang === "en" ? data.metaTitle : data.metaTitleAr,
        publisher: {
          "@type": "Organization",
          name: lang === "en" ? data.metaTitle : data.metaTitleAr,
          logo: "https://www.almounafies.com/logo.png",
          url: `https://www.almounafies.com/${lang}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `https://www.almounafies.com/${lang}/`,
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: lang === "en" ? "Home" : "الصفحة الرئيسية",
            item: `https://www.almounafies.com/${lang}/`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: lang === "en" ? "Home Page Sections" : "تفاصيل الصفحة الرئيسية",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: lang === "en" ? "Hero" : "القائمة الرئيسية",
            url: `https://www.almounafies.com/${lang}#hero`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: lang === "en" ? "Services" : "خدماتنا",
            url: `https://www.almounafies.com/${lang}#services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: lang === "en" ? "Trips" : "الرحلات",
            url: `https://www.almounafies.com/${lang}#trips`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: lang === "en" ? "Hotels" : "الفنادق",
            url: `https://www.almounafies.com/${lang}#hotels`,
          },
          {
            "@type": "ListItem",
            position: 5,
            name: lang === "en" ? "Countries" : "الدول",
            url: `https://www.almounafies.com/${lang}#countries`,
          },
          {
            "@type": "ListItem",
            position: 6,
            name: lang === "en" ? "Cities" : "المدن",
            url: `https://www.almounafies.com/${lang}#cities`,
          },
        ],
      },
    ],
  };

  return (
    <>
      {/* main page */}
      <Script
        id="Home-Page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Main page */}
      <div className="flex flex-col md:gap-y-20 gap-y-12 pb-10 ">
        {/* Hero Section */}
        <section id="hero">
          <CustomHeroSection
            lang={lang}
            isShowButton={true}
            textButtonEn={data.hero.hero_ButtonText}
            textButtonAr={data.hero.hero_ButtonTextAr}
            messages={masseges}
            titleEn={data.hero.hero_Title}
            titleAr={data.hero.hero_TitleAr}
            descriptionEN={data.hero.hero_Description}
            descriptionAr={data.hero.hero_DescriptionAr}
          />
        </section>

        {/* services section */}
        <section id="services">
          <ServicesSection lang={lang}>
            <CommonHeader
              lang={lang}
              titleEn={data.sections.testimonials?.title || "Our Services"}
              titleAr={data.sections.testimonials?.titleAr || "خدماتنا"}
              descriptionEN={
                data.sections.testimonials?.description ||
                "We offer a variety of services to make your travel experience unforgettable."
              }
              descriptionAr={
                data.sections.testimonials?.descriptionAr ||
                "نحن نقدم مجموعة متنوعة من الخدمات لجعل تجربتك في السفر لا تُنسى."
              }
            />
          </ServicesSection>
        </section>

        {/* Our Trips Section */}
        <section id="trips">
          <OurTrips lang={lang} data={data}>
            <CommonHeader
              lang={lang}
              titleEn={data.sections.ourTrips.title}
              titleAr={data.sections.ourTrips.titleAr}
              descriptionEN={data.sections.ourTrips.description}
              descriptionAr={data.sections.ourTrips.descriptionAr}
            />
          </OurTrips>
        </section>

        <section id="hotels">
          {/* Hotels Section */}
          <Hotels lang={lang} data={data}>
            <CommonHeader
              lang={lang}
              titleEn={data.sections.ourHotels.title}
              titleAr={data.sections.ourHotels.titleAr}
              descriptionEN={data.sections.ourHotels.description}
              descriptionAr={data.sections.ourHotels.descriptionAr}
            />
          </Hotels>
        </section>

        {/* Our Countries Section */}
        <section id="countries">
          <OurConturies lang={lang} data={data}>
            <CommonHeader
              lang={lang}
              titleEn={data.sections.ourCountries.title}
              titleAr={data.sections.ourCountries.titleAr}
              descriptionEN={data.sections.ourCountries.description}
              descriptionAr={data.sections.ourCountries.descriptionAr}
            />
          </OurConturies>
        </section>

        {/* testimonals Section */}
        <section id="testimonials" className="relative h-max">
          <Testimonials lang={lang}>
            <CommonHeader
              lang={lang}
              titleEn={data.sections.ourGoal.title}
              titleAr={data.sections.ourGoal.titleAr}
              descriptionEN={data.sections.ourGoal.description}
              descriptionAr={data.sections.ourGoal.descriptionAr}
            />
          </Testimonials>
          {/* <div className="absolute bottom-0 left-0 w-full h-20 bg-white z-30"></div> */}
        </section>
      </div>
    </>
  );
}
