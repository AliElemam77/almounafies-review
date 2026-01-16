"use client";
import React, { useState } from "react";
import {
  ArrowDownNarrowWideIcon,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { HotelList, Weather } from "@/types/packgesTypes";
import parse from "html-react-parser";
interface PackageInfoCardsProps {
  duration: number;
  groupSize: number;
  currentLang: string;
  detailedDescription: string;
  totalDuration: number;
  price: number;
  reviews: number;
  rating: number;
  hotels: HotelList[];
  weather: Weather;
}

export default function PackageInfoCards({
  currentLang,
  detailedDescription,
}: PackageInfoCardsProps) {
  const [activeSection, setActiveSection] = useState<
    "details" | "hotels" | "weather" | null
  >("details");

  return (
    <div className="px-4 md:px-0">
      {/* Single Clean Card */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
        {/* Header Section */}
        <div className="bg-[var(--primary-color)] p-4 md:p-6">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
            {currentLang === "en" ? "Package Details" : "تفاصيل الباقة"}
          </h2>
          <p className="text-white/80 text-sm md:text-base">
            {currentLang === "en"
              ? "Everything you need to know about this package"
              : "كل ما تحتاج معرفته عن هذه الباقة"}
          </p>
        </div>

        {/* Content Section */}
        <div className="p-4 md:p-6 ">
          {/* Accordion Sections */}
          <div className="space-y-4 mb-4">
            {/* Details Section */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() =>
                  setActiveSection(
                    activeSection === "details" ? null : "details"
                  )
                }
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <ArrowDownNarrowWideIcon className="w-5 h-5 text-[var(--secondary-color)]" />
                  <span className="font-semibold text-gray-800">
                    {currentLang === "en" ? "Package Details" : "تفاصيل الباقة"}
                  </span>
                </div>
                {activeSection === "details" ? (
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </button>
              {activeSection === "details" && (
                <div className="p-4 bg-white border-t border-gray-200 text-editor">
                  <div>{parse(detailedDescription.replace("<br>", ""))}</div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
