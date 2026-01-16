import React from "react";
import { motion } from "framer-motion";
import { Thermometer, Camera } from "lucide-react";
import { City } from "@/types/citiesTypes";
import parse from "html-react-parser";
interface CityOverviewProps {
  data: City;
  currentLang: string;
}

export default function CityOverview({ data, currentLang }: CityOverviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          {currentLang === "en" ? "Your Complete Travel & Tourism Guide to" : "دليلك الكامل للسفر والسياحة في "}{" "}
          {currentLang === "en" ? data.name : data.nameAr}
        </h2>
        <div className="text-gray-700 text-lg leading-relaxed text-editor">
          {currentLang === "en"
            ? parse(data.description.replace("<br>", "") || " ")
            : parse(data.descriptionAr.replace("<br>", "") || " ")}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.weather && (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Thermometer className="w-8 h-8 text-[var(--primary-color)]" />
              <h3 className="text-xl font-bold text-gray-900">
                {currentLang === "en" ? "Current Weather" : "الطقس الحالي"}
              </h3>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-[var(--primary-color)]">
                {data.weather.currentTemp}°C
              </p>
              <p className="text-gray-600">{data.weather.condition}</p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Camera className="w-8 h-8 text-[var(--primary-color)]" />
            <h3 className="text-xl font-bold text-gray-900">
              {currentLang === "en" ? "Attractions" : "المعالم"}
            </h3>
          </div>
          <p className="text-3xl font-bold text-[var(--primary-color)]">
            {data.attractions?.length || 0}
          </p>
          <p className="text-gray-600">
            {currentLang === "en" ? "Places to visit" : "أماكن للزيارة"}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
