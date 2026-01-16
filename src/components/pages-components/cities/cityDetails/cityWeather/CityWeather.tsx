import React from "react";
import { motion } from "framer-motion";
import { Thermometer, Wind, Droplets, Calendar } from "lucide-react";
import { City } from "@/types/citiesTypes";

interface CityWeatherProps {
  data: City;
  currentLang: string;
}

export default function CityWeather({ data, currentLang }: CityWeatherProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        {currentLang === "en" ? "Weather Information" : "معلومات الطقس"}
      </h2>

      {data.weather ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Current Weather */}
          <div className="bg-[var(--secondary-color)] rounded-2xl p-8 text-white">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">
                {currentLang === "en" ? "Current Weather" : "الطقس الحالي"}
              </h3>
              <Thermometer className="w-8 h-8" />
            </div>

            <div className="space-y-4">
              <div className="text-4xl font-bold">
                {data.weather.currentTemp}°C
              </div>
              <div className="text-lg opacity-90">
                {data.weather.condition}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                <div className="flex items-center gap-2">
                  <Droplets className="w-5 h-5" />
                  <div>
                    <div className="text-sm opacity-75">
                      {currentLang === "en" ? "Humidity" : "الرطوبة"}
                    </div>
                    <div className="font-semibold">
                      {data.weather.humidity}%
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Wind className="w-5 h-5" />
                  <div>
                    <div className="text-sm opacity-75">
                      {currentLang === "en" ? "Wind Speed" : "سرعة الرياح"}
                    </div>
                    <div className="font-semibold">
                      {data.weather.windSpeed} km/h
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-sm opacity-75 pt-2">
                {currentLang === "en" ? "Last updated" : "آخر تحديث"}:{" "}
                {new Date(data.weather.lastUpdated).toLocaleString()}
              </div>
            </div>
          </div>

          {/* Best Time to Visit */}
          {data.bestTimeToVisit && (
            <div className="bg-[var(--primary-color)] rounded-2xl p-8 text-white">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">
                  {currentLang === "en"
                    ? "Best Time to Visit"
                    : "أفضل وقت للزيارة"}
                </h3>
                <Calendar className="w-8 h-8" />
              </div>

              <div className="space-y-4">
                <p className="text-lg ">
                  {currentLang === "en"
                    ? data.bestTimeToVisit.description
                    : data.bestTimeToVisit.descriptionAr}
                </p>

                <div className="space-y-2">
                  <div className="text-sm opacity-75">
                    {currentLang === "en"
                      ? "Recommended Months"
                      : "الشهور الموصى بها"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data.bestTimeToVisit.months.map((month, index) => (
                      <span
                        key={index}
                        className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {month}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12">
          <Thermometer className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            {currentLang === "en"
              ? "No weather information available"
              : "لا توجد معلومات طقس متاحة"}
          </p>
        </div>
      )}
    </motion.div>
  );
}