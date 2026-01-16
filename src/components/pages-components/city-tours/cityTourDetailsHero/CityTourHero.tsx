"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, MapPin, Star } from "lucide-react";
import { CityTour } from "@/types/cityToursTypes";

interface CityTourHeroProps {
  data: CityTour;
  currentLang: string;
}

const CityTourHero: React.FC<CityTourHeroProps> = ({ data, currentLang }) => {
  return (
    <div className="relative h-[200px] md:h-[400px] overflow-hidden">
      <Image
        src={
          data?.images?.coverImage?.url
            ? `${data.images.coverImage.url}`
            : "/assets/placeholder.jpg"
        }
        alt={
          currentLang === "en"
            ? data?.images?.coverImage?.altAr ?? " "
            : data?.images?.coverImage?.alt ?? ""
        }
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-8">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            {/* Tags */}
            <div className="flex items-center gap-3 mb-4">
              {data.isPopular && (
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {currentLang === "en" ? "Popular" : "شائع"}
                </span>
              )}
              {data.isFeatured && (
                <span className="bg-[var(--secondary-color)] text-[var(--primary-color)] px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  {currentLang === "en" ? "Featured" : "مميز"}
                </span>
              )}
            </div>

            {/* Title */}

            <h1 className="text-xl md:text-4xl font-bold mb-3">
              {currentLang === "en" ? data.title : data.titleAr}
            </h1>
            {/* Location + Rating */}
            <div className="flex items-center gap-4 text-lg opacity-90">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>
                  {currentLang === "en"
                    ? data.city?.name || ""
                    : data.city?.nameAr || ""}
                </span>
              </div>
              <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {data.duration.hours}h •{" "}
                {currentLang === "en"
                  ? data.duration.type === "half_day"
                    ? "Half Day"
                    : "Full Day"
                  : data.duration.type === "half_day"
                  ? "نصف يوم"
                  : "يوم كامل"}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CityTourHero;
