import Image from "next/image";
import Link from "next/link";
import React from "react";
import { PackageCategory } from "@/types/packageCategoriesTypes";

interface PackageCardProps {
  pkg: PackageCategory;
  lang: string;
}

export default function PackageCard({ pkg, lang }: PackageCardProps) {
  const currentLang = lang;
  const isArabic = currentLang === "ar";

  // Memoized values to avoid recalculation
  const title = isArabic ? pkg.nameAr :  pkg.name;
  const description = isArabic ? pkg.descriptionAr : pkg.description;

  // Image URL with fallback
  const imageUrl = pkg.image?.url
    ? `${pkg.image.url}`
    : "/assets/placeholder.jpg";
  return (
    <Link
      href={`/${lang}/packages/${pkg.seo.slugUrl}`}
      className="group relative  transition-all duration-700 ease-out transform 
                 hover:scale-[1.02] hover:-translate-y-2
                 rounded-2xl md:rounded-3xl h-[400px]  md:h-[550px] overflow-hidden 
                 shadow-lg hover:shadow-2xl hover:shadow-black/25"
      aria-label={`View package: ${title}`}
    >
      {/* Image Section with smooth scaling */}
      <div className="relative w-full h-full overflow-hidden rounded-2xl md:rounded-3xl">
        <Image
          src={imageUrl}
          alt={isArabic ? pkg.image?.altAr ?? pkg.nameAr : pkg.image?.alt ?? pkg.name}
          fill
          className="object-cover transition-all duration-700 ease-out 
                     group-hover:scale-110 group-hover:brightness-110 group-hover:saturate-110"
          priority={false}
        />
      </div>

      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent 
                      transition-all duration-700 ease-out
                      group-hover:from-black/70 group-hover:via-black/20 group-hover:to-black/5
                      rounded-2xl md:rounded-3xl"
      />

      {/* Floating content with staggered animations */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-7 text-white z-10">
        <div className="transform transition-all duration-700 ease-out group-hover:-translate-y-3">
          {/* Title with wave animation */}
          <h3
            className="font-bold text-lg md:text-xl lg:text-2xl mb-3 line-clamp-2 leading-tight
                         transform transition-all duration-500 ease-out group-hover:text-yellow-100
                         drop-shadow-lg"
          >
            {title}
          </h3>

          {/* Description with fade in effect */}
          <p
            className="text-sm md:text-base text-gray-200 mb-4 line-clamp-2 leading-relaxed
                        transform transition-all duration-600 ease-out delay-100 
                        group-hover:text-gray-100 group-hover:translate-x-1
                        drop-shadow-md opacity-90 group-hover:opacity-100"
          >
            {description}
          </p>

          {/* Price section with slide up animation */}
        </div>

        {/* Subtle floating particles effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-1000 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-1 h-1 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 left-1/3 w-1 h-1 bg-cyan-400 rounded-full animate-pulse delay-300"></div>
          <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse delay-700"></div>
        </div>
      </div>

      {/* Subtle border glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl md:rounded-3xl border border-transparent 
                      group-hover:border-white/30 transition-all duration-700 ease-out
                      group-hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.1)]"
      ></div>
    </Link>
  );
}
