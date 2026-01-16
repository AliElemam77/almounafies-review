"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Globe, DollarSign, Languages, } from "lucide-react";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import { CountryDetails } from "@/types/countryDetailsTypes";

interface CountryHeroProps {
  country: CountryDetails;
  currentLang: string;
}

export default function CountryHero({
  country,
  currentLang,
}: CountryHeroProps) {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-container">
        <div className="container mx-auto ">
          <Breadcrumb
            lang={currentLang}
            items={[
              { label: "Tour Guide", labelAr: "الدليل السياحي", href: "/travel-guide" },
              { label: country.name, labelAr: country.nameAr, isActive: true },
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[30vh] md:h-[50vh] overflow-hidden">
        <Image
          src={
            country?.images?.coverImage?.url
              ? `${country?.images?.coverImage?.url}`
              : "/assets/placeholder.jpg"
          }
          alt={
            currentLang === "en"
              ? country?.images?.coverImage?.alt
              : country?.images?.coverImage?.altAr
          }
          fill
          className="object-cover transition-transform duration-1000 hover:scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 px-8">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <h1 className="text-xl md:text-5xl font-bold mb-4">
                {currentLang === "en" ? country.name : country.nameAr}
              </h1>

              <div className="flex  gap-6 text-xs md:text-base">
                <div className="flex items-center  gap-1">
                  <Globe className="w-5 h-5" />
                  <span>{country.continent}</span>
                </div>
                <div className="flex  gap-1">
                  <DollarSign className="w-5 h-5" />
                  <span>{country.currency}</span>
                </div>
                <div className="flex  gap-1">
                  <Languages className="w-5 h-5" />
                  <span>{country.language}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
