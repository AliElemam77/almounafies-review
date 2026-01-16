import React from "react";
import { motion } from "framer-motion";
import { CityTour } from "@/types/cityToursTypes";
import parse from "html-react-parser";
import { CheckCircle, Clock } from "lucide-react";
export default function Tabs({
  data,
  currentLang,
  activeTab,
}: {
  data: CityTour;
  currentLang: string;
  activeTab: string;
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Overview Tab */}
      {activeTab === "overview" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Description */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {currentLang === "en" ? "About This Tour" : "حول هذه الجولة"}
            </h2>
            <div className="text-gray-700 text-lg leading-relaxed">
              {currentLang === "en"
                ? parse(data.description || " ")
                : parse(data.descriptionAr)}
            </div>
          </div>

          {/* Highlights */}
          {(currentLang === "en" ? data.highlights : data.highlightsAr)
            ?.length > 0 && (
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {currentLang === "en" ? "Tour Highlights" : "أبرز معالم الجولة"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(currentLang === "en"
                  ? data.highlights
                  : data.highlightsAr
                )?.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Itinerary Tab */}
      {activeTab === "itinerary" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            {currentLang === "en" ? "Tour Itinerary" : "برنامج الجولة"}
          </h2>

          <div className="space-y-6">
            {[...data.itinerary]
              .sort((a, b) => a.order - b.order)
              .map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-2xl p-8 shadow-sm"
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-[var(--primary-color)] rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {item.order}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <h3 className="text-xl font-bold text-gray-900">
                          {currentLang === "en"
                            ? item.customLocation.name
                            : item.customLocation.nameAr}
                        </h3>
                        <span className="bg-[var(--secondary-color)] text-[var(--primary-color)] px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.duration}{" "}
                          {currentLang === "en" ? "min" : "دقيقة"}
                        </span>
                      </div>

                      <p className="text-gray-700 mb-4 leading-relaxed">
                        {currentLang === "en"
                          ? item.description
                          : item.descriptionAr}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
