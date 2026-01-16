"use client";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import AttractionCard from "./atrractionCard/AttractionCards";
import { CountryDetails } from "@/types/countryDetailsTypes";

interface CountryAttractionsProps {
  country: CountryDetails;
  currentLang: string;
}

export default function CountryAttractions({ country, currentLang }: CountryAttractionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        {currentLang === "en" ? "Tourist Attractions" : "المعالم السياحية"}
      </h2>

      {country.cities && country.cities.some(city => city.attractions && city.attractions.length > 0) ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {country.cities?.map((city) => 
            city.attractions?.map((attraction) => (
              <AttractionCard key={attraction._id} attraction={attraction} />
            ))
          )}
        </div>
      ) : (
        <div className="text-center py-12">
          <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            {currentLang === "en"
              ? "No attractions available"
              : "لا توجد معالم سياحية متاحة"}
          </p>
        </div>
      )}
    </motion.div>
  );
}

