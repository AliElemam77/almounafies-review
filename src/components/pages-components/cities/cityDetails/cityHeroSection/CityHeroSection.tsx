"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";
import { City } from "@/types/citiesTypes";
import Link from "next/link";

interface CityHeroSectionProps {
  data: City;
  currentLang: string;
}

export default function CityHeroSection({
  data,
  currentLang,
}: CityHeroSectionProps) {
  return (
    <div className="relative h-[200px] md:h-[400px] overflow-hidden">
      <Image
        src={
          data.images?.[0]?.url
            ? `${data.images?.[0]?.url}`
            : "/assets/placeholder.jpg"
        }
        alt={currentLang === "en" ? data?.images[0]?.alt ?? " " : data?.images[0]?.altAr ?? " "}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 ">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <div className="flex items-center gap-3 mb-4">
              {data.isPopular && (
                <span className="bg-[var(--secondary-color)] text-[var(--primary-color)] px-3 py-1 rounded-full text-sm font-semibold">
                  {currentLang === "en" ? "Popular" : "شائع"}
                </span>
              )}
              {data.isFeatured && (
                <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  {currentLang === "en" ? "Featured" : "مميز"}
                </span>
              )}
            </div>

            <h1 className="text-xl md:text-4xl font-bold mb-4">
              {currentLang === "en" ? data.name + " city": "مدينة " + data.nameAr}
            </h1>

            <div className="flex items-center gap-2 text-lg opacity-90 hover:underline hover:underline-offset-8 hover:text-[var(--secondary-color)]">
              <MapPin className="w-5 h-5" />
              <Link href={`${currentLang === "en" ? "/en/travel-guide" : "/ar/travel-guide"}/${data.country?.seo?.slugUrl}`}>{currentLang === "en" ? data.country?.name : data.country?.nameAr}</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
