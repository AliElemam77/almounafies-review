import React, { ReactElement } from "react";
import dynamic from "next/dynamic";
import SectionButton from "@/components/common/sectionButton/SectionButton";
import CardLoader from "@/components/common/cardLoader/CardLoader";
import { Package } from "@/types/packgesTypes";

const PackageCard = dynamic(() => import("./PackageCard"), {
  loading: () => <CardLoader />,
});

export default async function OurPackageSection({
  lang,
  children,
}: {
  lang: string;
  children: ReactElement;
}) {
  async function fetchPackages() {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/packages?page=1&isFeatured=true&limit=3`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      return { data: [], error: true };
    }

    const data = await res.json();
    return { data: data.data, error: false };
  }

  const data = await fetchPackages();

  return (
    <section
      id="our-packages"
      className="bg-[var(--background-color)] relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-indigo-200 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div>{children}</div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
          {data.data.packages.map((pkg: Package) => (
            <PackageCard key={pkg._id} pkg={pkg} lang={lang} />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
          {data.data.packages.length == 0 && (
            <>
              <CardLoader />
              <CardLoader />
              <CardLoader />
            </>
          )}
        </div>

        <SectionButton
          lang={lang}
          href="/packages"
          titleEn="View All Packages"
          titleAr="عرض جميع الباقات"
        />
      </div>
    </section>
  );
}
