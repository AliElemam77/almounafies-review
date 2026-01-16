import React from "react";
import { MapPin, Package, Star, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Country } from "@/types/packageCategoriesCountryTypes";

export default function CountryPackageCategoryCard({
  country,
  resolvedLang,
  packagesSlugUrl,
}: {
  country: Country;
  resolvedLang: string;
  packagesSlugUrl?: string;
}) {
  return (
    <Link
      href={`/${resolvedLang}/packages/${packagesSlugUrl}/${country.seo.slugUrl}`}
      className="group block relative rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
    >
      {/* Image Section */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <Image
          width={400}
          height={300}
          src={
            country.images.coverImage.url
              ? `${country.images.coverImage?.url}`
              : "/assets/placeholder.jpg"
          }
          alt={
            resolvedLang === "en"
              ? country.images.coverImage.alt ?? country.name
              : country.images.coverImage.altAr ?? country.nameAr
          }
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Top Badges Row */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          {/* Rating Badge */}
          <div className="bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-lg ml-auto">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-bold text-gray-900">New</span>
          </div>
        </div>

        {/* Bottom Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:translate-x-1 transition-transform duration-300">
            {resolvedLang === "en" ? country.name : country.nameAr}
          </h3>

          <div className="flex items-center gap-4 text-white/90">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{country.continent}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-white/60" />
            <span className="text-sm font-medium">{country.currency}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 bg-gradient-to-b from-gray-50 to-white">
        {/* Description */}
        <div className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {resolvedLang === "en"
            ? country.descriptionFlutter
            : country.descriptionArFlutter}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          {/* Packages Count */}
          <div className="flex items-center gap-2 text-[var(--color-primary)]">
            <Package className="w-5 h-5" />
            <span className="text-sm font-bold">
              {country.packagesCount}{" "}
              <span className="font-normal text-gray-600">
                {resolvedLang === "en" ? "packages" : "باقة"}
              </span>
            </span>
          </div>

          {/* CTA Arrow */}
          <div className="flex items-center gap-1 text-[var(--color-primary)]  transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
            <span className="text-sm font-semibold">
              {resolvedLang === "en" ? "Explore" : "استكشف"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:shadow-lg rounded-2xl transition-colors duration-300 pointer-events-none" />
    </Link>
  );
}
