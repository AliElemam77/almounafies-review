"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, MapPin } from "lucide-react";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import CityCard from "@/components/pages-components/cities/cityCard/CityCard";
import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import CommonHeader from "@/components/common/header/CommonHeader";
import { City } from "@/types/citiesTypes";
import { SeoPage } from "@/types/seoPageTypes";

interface CitiesClientProps {
  cities: City[];
  total: number;
  lang: string;
  seoPage: SeoPage;
}

export default function CitiesClient({
  cities,
  total,
  lang,
  seoPage,
}: CitiesClientProps) {
  const currentLang = lang;
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCities, setFilteredCities] = useState<City[]>(cities);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredCities(cities);
    } else {
      const filtered = cities.filter(
        (city) =>
          currentLang === "en"
            ? city.name.toLowerCase().includes(searchTerm.toLowerCase())
            : city.nameAr.includes(searchTerm)
      );
      setFilteredCities(filtered);
    }
  }, [searchTerm, cities, currentLang]);

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-container bg-white">
        <div className="container mx-auto">
          <Breadcrumb
            lang={currentLang}
            items={[{ label: "Cities", labelAr: "المدن", isActive: true }]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <CustomHeroSection
        lang={currentLang}
        messages={[
          {
            id: "cities",
            textAr: "المدن",
            textEn: "Cities",
            route: "/cities",
            sectionId: "cities",
          },
        ]}
        isShowButton={false}
        titleEn={seoPage?.hero.hero_Title}
        titleAr={seoPage?.hero.hero_TitleAr}
        descriptionEN={seoPage?.hero.hero_Description}
        descriptionAr={seoPage?.hero.hero_DescriptionAr}
      />

      {/* Header */}
      <div id="cities" className="my-4">
        <CommonHeader
          lang={currentLang}
          titleEn={seoPage?.header.header_Title}
          titleAr={seoPage?.header.header_TitleAr}
          descriptionEN={seoPage?.header.header_Description}
          descriptionAr={seoPage?.header.header_DescriptionAr}
        />
      </div>

      {/* Search Bar */}
      <div className="container mx-auto px-4 mb-8">
        <div className="max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={
                currentLang === "en" ? "Search cities..." : "البحث في المدن..."
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Cities Grid */}
      <div className="container mx-auto px-4 pb-8">
        {filteredCities.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCities.map((city) => (
              <motion.div
                key={city._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <CityCard city={city} lang={currentLang} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {currentLang === "en" ? "No cities found" : "لا توجد مدن"}
            </h3>
            <p className="text-gray-600">
              {currentLang === "en"
                ? "Try adjusting your search terms"
                : "حاول تعديل مصطلحات البحث"}
            </p>
          </div>
        )}
      </div>

      {/* Results Count */}
      {filteredCities.length > 0 && (
        <div className="container mx-auto px-4 pb-8">
          <div className="text-center text-gray-600">
            {currentLang === "en"
              ? `Showing ${filteredCities.length} of ${total} cities`
              : `عرض ${filteredCities.length} من ${total} مدينة`}
          </div>
        </div>
      )}
    </>
  );
}
