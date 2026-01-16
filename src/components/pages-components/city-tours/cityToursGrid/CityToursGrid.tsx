"use client";
import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { CityTour } from "@/types/cityToursTypes";
import CityTourCard from "../cityTourCard/CityTourCard";

interface CityToursGridProps {
  filteredTours: CityTour[];
  total: number;
  lang: string;
}

export default function CityToursGrid({ filteredTours, total, lang }: CityToursGridProps) {
  const currentLang = lang;

  return (
    <div className="container mx-auto px-4 pb-8">
      {filteredTours.length > 0 ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredTours.map((tour) => (
              <CityTourCard key={tour._id} tour={tour} lang={currentLang} />
            ))}
          </motion.div>

          {/* Results Count */}
          <div className="text-center text-gray-600 mt-8">
            {currentLang === "en"
              ? `Showing ${filteredTours.length} of ${total} tours`
              : `عرض ${filteredTours.length} من ${total} جولة`}
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {currentLang === "en" ? "No tours found" : "لا توجد جولات"}
          </h3>
          <p className="text-gray-600">
            {currentLang === "en"
              ? "Try adjusting your search terms or filters"
              : "حاول تعديل مصطلحات البحث أو المرشحات"}
          </p>
        </div>
      )}
    </div>
  );
}