import PackageHero from "@/components/pages-components/packages/packageDetails/packageHero/PackageHero";
import PackageInfoCards from "@/components/pages-components/packages/packageDetails/packageInfoCards/PackageInfoCards";
import PackageHeader from "@/components/pages-components/packages/packageDetails/packageHeader/PackageHeader";
import PackageSidebar from "@/components/pages-components/packages/packageDetails/packageSidebar/PackageSidebar";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import ItineraryTimeline from "@/components/pages-components/packages/itineraryTimeline/ItineraryTimeline";
import { Metadata } from "next";
import Script from "next/script";
import Include_excludeSection from "@/components/pages-components/packages/packageDetails/include_excludeSection/include_excludeSection";
import PackageDetailsCityCard from "@/components/pages-components/packages/packageDetailsCityCard/packageDetailsCityCard";
import { Destination } from "@/types/packgesTypes";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; packageSlug: string }>;
}): Promise<Metadata> {
  const { lang, packageSlug } = await params;
  const resolvedParams = await params;
  const arr = Object.values(resolvedParams);
  arr.splice(1, 0, "packages");
  const paramsString = arr.join("/");
  const data = await fetchSinglePackage(packageSlug);
  const seo = data.seo;

  const isEnglish = lang === "en";

  const title = isEnglish ? seo.metaTitle : seo.metaTitleAr;
  const description = isEnglish ? seo.metaDescription : seo.metaDescriptionAr;
  const keywords = isEnglish ? seo.keywords : seo.keywordsAr;
  const ogTitle = seo.ogTitle;
  const ogDescription = seo.ogDescription;
  const ogImage = seo.ogImage;
  const canonicalUrl = `https://www.almounafies.com/${paramsString}`;

  return {
    title,
    description,
    keywords: keywords,
    alternates: {
      canonical: canonicalUrl,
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
async function fetchSinglePackage(slug: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/packages/${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) notFound();

  const data = await res.json();
  return data.data;
}

export default async function PackagePage({
  params,
}: {
  params: Promise<{ packageSlug: string; lang: string }>;
}) {
  const resolvedParams = await params;

  const pkg = await fetchSinglePackage(resolvedParams.packageSlug);

  const paramsArr = Object.values(resolvedParams);
  const paramsString = paramsArr.join("/");
  const currentLang = resolvedParams.lang;

  const urlBase = `https://www.almounafies.com`;

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: urlBase },
          {
            "@type": "ListItem",
            position: 2,
            name: "Packages",
            item: `${urlBase}/packages`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name:
              currentLang === "en"
                ? pkg.packageType?.name
                : pkg.packageType?.nameAr,
            item: `${urlBase}/${paramsArr.splice(0, 2).join("/")}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: currentLang === "en" ? pkg.title : pkg.titleAr,
            item: `${urlBase}/${paramsString}`,
          },
        ],
      },
    ].filter(Boolean),
  };

  return (
    <>
      <Script
        id="package-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <div className="min-h-screen">
        {/* Breadcrumb */}
        <div className="breadcrumb-container">
          <div className="container mx-auto">
            <Breadcrumb
              lang={currentLang}
              items={[
                {
                  label: "Packages",
                  labelAr: "الباقات",
                  href: "/packages",
                },
                {
                  label: currentLang === "en" ? pkg.title : pkg.titleAr,
                  labelAr: currentLang === "en" ? pkg.title : pkg.titleAr,
                  isActive: true,
                },
              ]}
            />
          </div>
        </div>

        <div className="container mx-auto mt-10">
          <>
            {/* Header */}
            <PackageHeader
              name={currentLang === "en" ? pkg.title : pkg.titleAr}
              duration={{
                days: pkg.duration?.days,
                nights: pkg.duration?.nights,
              }}
              currentLang={currentLang}
            />

            {/* Hero */}
            <div className="relative overflow-hidden px-4 md:px-0">
              <div className="relative overflow-hidden h-64 md:h-96 lg:h-[600px] w-full rounded-lg">
                <Image
                  src={pkg.images?.coverImage?.url}
                  alt={pkg.images?.coverImage?.alt}
                  fill
                  sizes="100vw"
                  quality={100}
                  className="w-full h-full object-cover absolute  "
                />
              </div>

              <PackageHero
                name={currentLang === "en" ? pkg.title : pkg.titleAr}
                duration={pkg.duration?.days}
                currentLang={currentLang}
              />
            </div>

            {/* Content */}
            <div className="w-full py-6 md:py-8 lg:py-12">
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 md:gap-8">
                {/* Main Content */}
                <div className="xl:col-span-3">
                  <PackageInfoCards
                    detailedDescription={
                      currentLang === "en" ? pkg.description : pkg.descriptionAr
                    }
                    weather={pkg.destinations[0]?.weather}
                    duration={pkg.duration.days}
                    groupSize={pkg.availability.maxGroupSize}
                    currentLang={currentLang}
                    totalDuration={pkg.duration.days}
                    price={pkg.pricing.basePrice}
                    reviews={pkg.totalReviews}
                    rating={pkg.averageRating}
                    hotels={pkg.hotels}
                  />
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {pkg.destinations.map((destination: Destination) => (
                      <PackageDetailsCityCard
                        key={destination._id}
                        {...destination}
                      />
                    ))}
                  </div>
                  <ItineraryTimeline
                    itinerary={pkg.itinerary}
                    currentLang={currentLang}
                  />
                  <Include_excludeSection
                    includes={pkg.includes}
                    excludes={pkg.excludes}
                    lang={currentLang}
                  />
                </div>

                {/* Sidebar */}
                <PackageSidebar
                  pkgName={pkg.title}
                  pkgNameAr={pkg.titleAr}
                  currentLang={currentLang}
                />
              </div>
            </div>
          </>
        </div>
      </div>
    </>
  );
}
