import React from "react";
import { MapPin, Clock } from "lucide-react";

interface PackageHeroProps {
  // locationDisplay: string;
  name: string;
  duration: number;
  currentLang: string;
}

export default function PackageHero({
  // locationDisplay,
  name,
  duration,
  currentLang,
}: PackageHeroProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10" />

      {/* Content */}
      <div className="absolute inset-0 flex items-end z-20">
        <div className="w-full px-4 md:px-6 pb-4 md:pb-8 text-white">
          <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-4">
            <MapPin className="w-3 h-3 md:w-5 md:h-5" />
            {/* <span className="text-sm md:text-lg">{locationDisplay}</span> */}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-2 md:mb-4 leading-tight">
            {name}
          </h2>
          <div className="flex flex-wrap items-center gap-3 md:gap-6 text-sm md:text-lg">
            <div className="flex items-center gap-1 md:gap-2">
              <Clock className="w-3 h-3 md:w-5 md:h-5" />
              <span className="text-sm md:text-base">
                {duration} {currentLang === "en" ? "days" : "أيام"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
