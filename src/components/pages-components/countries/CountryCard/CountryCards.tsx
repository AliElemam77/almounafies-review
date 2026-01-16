import React from "react";
import CountryTag from "./CountryTag";
import { Country } from "@/types/countryTypes";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import parse from "html-react-parser";

export default function CountryCard({
  country,
  lang,
}: {
  country: Country;
  lang: string;
}) {
  const currentLang = lang;

  const defaultImageUrl = "/assets/placeholder.jpg";

  const bgImage = country?.images?.coverImage
    ? `${country.images.coverImage.url}`
    : defaultImageUrl;

  return (
    <div className="relative rounded-3xl overflow-hidden h-96 shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 bg-gray-100 group">
      {/* Clickable Overlay */}
      <Link
        href={`/${lang}/travel-guide/${country.seo.slugUrl}`}
        className="absolute inset-0 z-10"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 group-hover:scale-125 group-hover:rotate-2"
          style={{ backgroundImage: `url(${bgImage})` }}
        />

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-color)]/20 via-transparent to-[var(--secondary-color)]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {/* Title */}
        <div className="absolute bottom-30 left-0 right-0 p-6">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-black text-2xl text-white drop-shadow-lg transition-all duration-500">
              {currentLang === "en" ? country?.name : country?.nameAr}
            </h3>
            <ArrowUpRight className="w-6 h-6 text-[var(--secondary-color)]" />
          </div>
        </div>
      </Link>

      {/* Description + Tags (not clickable) */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 pointer-events-none">
        <div className="overflow-hidden transition-all duration-700 max-h-40">
          <div className="space-y-4 transition-transform duration-500">
            {/* Description */}
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <div className="text-white/95 text-sm leading-relaxed line-clamp-2 font-medium">
                {parse(
                  currentLang === "en"
                    ? country?.description || ""
                    : country?.descriptionAr || ""
                )}
              </div>
            </div>

            {/* Tags */}
            <div className="flex gap-2 flex-wrap">
              <CountryTag tag={country?.continent} />
            </div>
          </div>
        </div>
      </div>

      {/* Border Effects */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/30 transition-all duration-700" />
      <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-[var(--secondary-color)]/50 transition-all duration-700 delay-100" />

      {/* Shine Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[var(--secondary-color)]/20 to-transparent transform skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-1000 delay-200" />
    </div>
  );
}
