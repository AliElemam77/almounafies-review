import React from "react";
import { Clock, ArrowRight } from "lucide-react";
import { Package } from "@/types/typedCityPackages";
import Image from "next/image";
import Link from "next/link";
import parse from "html-react-parser";

const PackageCityCountryCategoryCard = ({
  packageTypeSlug,
  countrySlug,
  pkg,
  lang,
}: {
  pkg: Package;
  lang: string;
  packageTypeSlug: string;
  countrySlug: string;
}) => {
  return (
    <Link
      href={`/${lang}/packages/${packageTypeSlug}/${countrySlug}/${pkg.seo.slugUrl}`}
      className="group relative block rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden">
        <Image
          width={800}
          height={400}
          src={pkg?.images?.coverImage?.fullUrl}
          alt={
            lang === "en"
              ? pkg?.images?.coverImage?.alt ?? pkg.title
              : pkg?.images?.coverImage?.altAr ?? pkg.titleAr
          }
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-in-out"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Package Type Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[var(--color-primary)] px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            {lang === "en" ? pkg.packageType.name : pkg.packageType.nameAr}
          </span>
        </div>

        {/* Duration Badge */}
        {pkg.duration && (
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm text-white px-3 py-2 rounded-full text-sm font-medium">
              <Clock size={16} />
              <span>
                {pkg.duration.days} {lang === "en" ? "days" : "أيام"}
              </span>
            </div>
          </div>
        )}

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
            {lang === "en" ? pkg.title : pkg.titleAr}
          </h3>

          {/* Description - Hidden by default, shown on hover */}
          <div className="max-h-0 overflow-hidden group-hover:max-h-32 transition-all duration-600 ease-out">
            <div className="text-gray-200 text-sm line-clamp-3 mb-4">
              {lang === "en"
                ? parse(pkg.description.split(" ").slice(0, 15).join(" "))
                : parse(pkg.descriptionAr.split(" ").slice(0, 15).join(" "))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex items-center gap-2 text-white font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <span className="text-sm sm:text-base">
              {lang === "en" ? "View Details" : "عرض التفاصيل"}
            </span>
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      {/* Hover Effect Accent */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:shadow-xl rounded-2xl transition-all duration-300 pointer-events-none" />
    </Link>
  );
};

export default PackageCityCountryCategoryCard;
