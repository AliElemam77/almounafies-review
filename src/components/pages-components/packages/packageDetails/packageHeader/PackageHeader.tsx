import { BedDouble, SunMedium } from "lucide-react";
import React from "react";

interface PackageHeaderProps {
  name: string;
  duration: Record<string, number>;
  currentLang: string;
}

export default function PackageHeader({
  name,
  duration,
  currentLang,
}: PackageHeaderProps) {
  return (
    <div className="mb-6 md:mb-8 px-4 md:px-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-3 md:mb-4 text-gray-600">
        <span className="text-xs md:text-sm">
          {currentLang === "en" ? "Travel Package" : "باقة سفر"}
        </span>
        <span className="text-xs md:text-sm">•</span>
        <span className="text-xs md:text-sm">{name}</span>
      </div>

      {/* Package Title */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
        {name}
      </h1>

      {/* Rating & Basic Info */}
      <div className="flex flex-wrap items-center gap-3 md:gap-6 text-gray-700 text-sm md:text-base">
        {/* Duration */}
        <div className="flex items-center gap-1">
          <SunMedium />
          <span className="text-xs md:text-sm">
            {duration.days} {currentLang === "en" ? "Days" : "ايام"} {}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <BedDouble />
          <span className="text-xs md:text-sm">
            {duration.nights} {currentLang === "en" ? "nights" : "ليالي"} {}
          </span>
        </div>
      </div>
    </div>
  );
}
