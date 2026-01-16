/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import Image from "next/image";
import { Calendar, Users, MapPin, Star } from "lucide-react";
import HoverWhatsUpIcon from "@/components/common/hoverWhatsUpIcon/HoveredWhatsIcon";
import Link from "next/link";
import { Destination, Package } from "@/types/packgesTypes";

interface PackageCardProps {
  pkg: Package;
  lang: string;
}

export default function PackageCard({ pkg, lang }: PackageCardProps) {
  const currentLang = lang;
  return (
    <div className="rounded-2xl overflow-hidden shadow-sm transition-all duration-500 transform">
      {/* Image - clickable */}
      <Link href={`/${lang}/packages/${pkg._id}`}>
        <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden cursor-pointer">
          <Image
            src={
              pkg.images?.coverImage?.url
                ? `${pkg.images.coverImage?.url}`
                : "/assets/asset-1.jpeg"
            }
            alt={currentLang === "en" ? pkg.images.coverImage?.alt ?? pkg.title : pkg.images.coverImage?.alt ?? pkg.titleAr}
            width={800}
            height={556}
            className="w-full h-full object-fill group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

          {/* Category Badge */}
          {/* <div className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-white/90 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 flex items-center gap-1 sm:gap-2">
            <span className="text-xs sm:text-sm font-semibold text-gray-700">
              {currentLang === "en"
                ? pkg.packageType.name
                : pkg.packageType.nameAr}
            </span>
          </div> */}

          {/* Rating */}
          <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 flex items-center gap-1">
            <Star
              size={16}
              className="text-[var(--secondary-color)] fill-current"
            />
            <span className="text-xl sm:text-sm font-semibold text-gray-700">
              {pkg.averageRating}
            </span>
          </div>

          {/* Location */}
          <div className="absolute bottom-3 flex flex-col justify-start items-end left-3 text-white">
            <h3 className="text-lg sm:text-xl font-bold mb-1"></h3>
            <div className="flex items-center gap-1 text-white/90 text-sm backdrop-blur-lg bg-white/30 rounded-full px-2 sm:px-3 py-1">
              <MapPin size={14} />
              {pkg.destinations.map((destination: Destination) => (
                <span
                  key={destination._id}
                  className="text-xs sm:text-sm font-semibold"
                >
                  {currentLang === "en" ? destination.name : destination.nameAr}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 sm:p-6">
        {/* Title - clickable */}
        <Link href={`/${lang}/packages/${pkg._id}`}>
          <p className="leading-relaxed font-bold text-2xl truncate cursor-pointer hover:text-[var(--primary-color)] transition-colors">
            {currentLang === "en" ? pkg.title : pkg.titleAr}
          </p>
        </Link>

        {/* description */}
        <p className="leading-relaxed text-sm sm:text-base truncate">
          {currentLang === "en" ? pkg.description : pkg.descriptionAr}
        </p>

        {/* Tags */}
        <div className="mb-4 sm:mb-6">
          <h4 className="font-semibold text-[var(--primary-color)] mb-2 text-sm sm:text-base">
            {currentLang === "en" ? " included:" : "متضمن:"}
          </h4>
          <div className="flex gap-2">
            {currentLang === "en"
              ? pkg.tags.map((tag: string, index) => (
                  <span
                    key={index}
                    className="text-xs sm:text-sm font-semibold text-gray-700"
                  >
                    {tag}
                  </span>
                ))
              : pkg.tagsAr.map((tag: any, index) => (
                  <span
                    key={index}
                    className="text-xs sm:text-sm font-semibold text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex items-center justify-between mb-4 sm:mb-6 text-xs sm:text-sm ">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>
              {currentLang === "en" ? "Duration:" : "المدة:"}{" "}
              {pkg.duration.days} {currentLang === "en" ? "Days" : "أيام"}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} />
            <span>
              {currentLang === "en" ? "Group Size:" : "حجم المجموعة:"}{" "}
              {pkg.availability.maxGroupSize} - {pkg.availability.minGroupSize}
            </span>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0 flex items-center gap-2">
            <div className="text-xl font-bold truncate">
              {pkg.pricing.basePrice} {pkg.pricing.currency}
            </div>
            <div className="text-xs text-gray-500/70 whitespace-nowrap">
              {currentLang === "en" ? "/person" : "/شخص"}
            </div>
          </div>
          <a
            href={`https://wa.me/+201023384485?text=${encodeURIComponent(
              currentLang === "en"
                ? "I want to book this package "
                : "أريد حجز هذه الباقة "
            )}${encodeURIComponent(
              currentLang === "en" ? pkg.title : pkg.titleAr
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-green-600/80 text-white/90 px-3 sm:px-4 py-2 sm:py-3 rounded-xl font-bold hover:bg-[var(--secondary-color)]/90 transition-colors duration-300 flex items-center justify-center gap-2 group text-sm sm:text-base min-w-[120px]"
          >
            <span className="whitespace-nowrap">
              {currentLang === "en" ? "Book Now" : "احجز الآن"}
            </span>
            <div className="w-5 h-5 flex-shrink-0">
              <HoverWhatsUpIcon />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
