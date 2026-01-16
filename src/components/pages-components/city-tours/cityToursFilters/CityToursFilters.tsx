import React from "react";
import { Search, Filter } from "lucide-react";

interface CityToursFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterType: string;
  setFilterType: (type: string) => void;
  lang: string;
}

export default function CityToursFilters({
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
  lang
}: CityToursFiltersProps) {
  const currentLang = lang;

  return (
    <div className="container mx-auto px-4 mb-8">
      <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
        {/* Search Bar */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={
                currentLang === "en"
                  ? "Search tours, cities..."
                  : "البحث في الجولات، المدن..."
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {/* Filter Dropdown */}
        <div className="md:w-48">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent outline-none transition-all appearance-none bg-white"
            >
              <option value="all">
                {currentLang === "en" ? "All Tours" : "جميع الجولات"}
              </option>
              <option value="featured">
                {currentLang === "en" ? "Featured" : "مميزة"}
              </option>
              <option value="popular">
                {currentLang === "en" ? "Popular" : "شائعة"}
              </option>
              <option value="half_day">
                {currentLang === "en" ? "Half Day" : "نصف يوم"}
              </option>
              <option value="full_day">
                {currentLang === "en" ? "Full Day" : "يوم كامل"}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}