import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Camera, MapPin } from "lucide-react";
import { City } from "@/types/citiesTypes";

interface CityAttractionsProps {
  data: City;
  currentLang: string;
}

export default function CityAttractions({
  data,
  currentLang,
}: CityAttractionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        {currentLang === "en" ? "Attractions to Visit" : "المعالم السياحية"}
      </h2>

      {data.attractions && data.attractions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.attractions.map((attraction) => (
            
            <div
              key={attraction._id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  width={400}
                  height={300}
                  src={
                    attraction.images && attraction.images.length > 0
                      ? `${attraction.images[0].url}`
                      : "/assets/asset-1.jpeg"
                    // `${process.env.NEXT_PUBLIC_API_URL}${attraction.images[0].url}`
                    // '/assets/asset-1.jpeg'
                  }
                  alt={
                    currentLang === "en" ? attraction.name : attraction.nameAr
                  }
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {currentLang === "en" ? attraction.name : attraction.nameAr}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {currentLang === "en"
                    ? attraction.description
                    : attraction.descriptionAr}
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin className="w-4 h-4" />
                  <span>
                    {attraction.coordinates.latitude.toFixed(4)},{" "}
                    {attraction.coordinates.longitude.toFixed(4)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            {currentLang === "en"
              ? "No attractions available"
              : "لا توجد معالم متاحة"}
          </p>
        </div>
      )}
    </motion.div>
  );
}
