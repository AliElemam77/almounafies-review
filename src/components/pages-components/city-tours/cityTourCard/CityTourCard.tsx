import React from "react";
import Image from "next/image";
import { MapPin, Clock, Star, Sparkles, TrendingUp } from "lucide-react";
import { CityTour } from "@/types/cityToursTypes";
import Link from "next/link";
import parse from "html-react-parser";
import { formatRating } from "@/helpers/randomRate/randomRate";
interface CityTourCardProps {
  tour: CityTour;
  lang: string;
}

export default function CityTourCard({ tour, lang }: CityTourCardProps) {
  const currentLang = lang;
  const isArabic = currentLang === "ar";

  // Helper functions
  const getTourTitle = () => (isArabic ? tour.titleAr : tour.title);
  const getDescription = () =>
    isArabic ? tour.descriptionAr : tour.description;
  const getHighlights = () => (isArabic ? tour.highlightsAr : tour.highlights);

  const getImageUrl = () => {
    const baseUrl = tour.images?.coverImage?.url || "/assets/placeholder.jpg";
    return tour.images?.coverImage?.url ? `${baseUrl}` : baseUrl;
  };

  return (
    <Link
      className="group relative bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden 
                 shadow-xl border border-gray-100 
                 hover:shadow-2xl hover:shadow-[#102e4f]/20
                 transition-all duration-700 ease-out 
                 cursor-pointer"
      href={`/${lang}/city-tours/${tour.seo.slugUrl}`}
    >
      {/* Tour Image Section */}
      <div className="relative h-52 md:h-60 overflow-hidden">
        <Image
          src={getImageUrl()}
          alt={
            isArabic
              ? tour?.images?.coverImage?.altAr ?? " "
              : tour?.images?.coverImage?.alt ?? " "
          }
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-all duration-700 ease-out 
                     group-hover:scale-110 group-hover:brightness-110 group-hover:saturate-110"
          priority={false}
        />

        {/* Enhanced gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t 
                        from-[#102e4f]/90 via-[#102e4f]/40 to-transparent
                        group-hover:from-[#102e4f]/70 group-hover:via-[#102e4f]/25
                        transition-all duration-700"
        />

        {/* Enhanced Badges */}
        <div className="absolute top-4 left-4 flex  gap-2 z-10">
          {tour.isFeatured && (
            <span
              className="flex items-center gap-1.5 bg-[var(--secondary-color)] 
                         text-[#102e4f] px-3 py-1.5 rounded-full text-xs font-bold
                         shadow-lg shadow-[#ffc40e]/40
                         transform transition-all duration-300 group-hover:scale-105"
            >
              <Sparkles className="w-3 h-3" />
              {isArabic ? "مميز" : "Featured"}
            </span>
          )}
          {tour.isPopular && (
            <span
              className="flex items-center gap-1.5 bg-[var(--primary-color)] 
                         text-white px-3 py-1.5 rounded-full text-xs font-bold
                         shadow-lg shadow-[#102e4f]/40
                         transform transition-all duration-300 group-hover:scale-105"
            >
              <TrendingUp className="w-3 h-3" />
              {isArabic ? "شائع" : "Popular"}
            </span>
          )}
        </div>

        {/* Enhanced Duration Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div
            className="flex items-center gap-1.5 backdrop-blur-xl bg-white/25 
                       text-white px-4 py-2 rounded-2xl text-sm font-bold
                       border border-white/30 shadow-lg
                       transform transition-all duration-300 group-hover:scale-105 "
          >
            <Clock className="w-4 h-4" />
            <span>{tour.duration.hours} h</span>
          </div>
        </div>

        {/* Enhanced Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="transform transition-all duration-500 group-hover:-translate-y-2">
            <h3
              className="text-white text-xl font-bold mb-2 line-clamp-2 leading-tight
                           drop-shadow-lg  transition-colors duration-300"
            >
              {getTourTitle()}
            </h3>
            <div className="flex items-center gap-2 text-white/90 text-sm">
              <div
                className="flex items-center gap-1 backdrop-blur-md bg-white/10 
                              rounded-full px-3 py-1 border border-white/20"
              >
                <MapPin className="w-3 h-3" />
                <span className="font-medium">
                  {/* City name would go here */}
                  {isArabic ? "جولة في المدينة" : "City Tour"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Tour Content */}
      <div className="p-6 space-y-5">
        {/* Description with improved styling */}
        <div className="transform transition-all duration-500 group-hover:translate-x-1">
          <div
            className="text-gray-600 leading-relaxed text-sm line-clamp-3
                        group-hover:text-[#102e4f] transition-colors duration-300 truncate"
          >
            {parse(getDescription() || "")}
          </div>
        </div>

        {/* Enhanced Highlights Section */}
        {getHighlights().length > 0 && (
          <div
            className="bg-[var(--primary-color)]/3 rounded-2xl p-4 
                     transform transition-all duration-500 
                      group-hover:scale-[1.01]"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-[var(--secondary-color)]/10 rounded-xl">
                <Star className="w-4 h-4 text-[#102e4f]" />
              </div>
              <h4 className="font-bold text-[#102e4f]">
                {isArabic ? "أبرز المعالم" : "Highlights"}
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {getHighlights()
                .slice(0, 4)
                .map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-2 bg-[var(--primary-color)]/5 rounded-lg
                          transform transition-all duration-300 hover:scale-105 hover:bg-[#ffc40e]/5"
                  >
                    <div
                      className="w-2 h-2 bg-gradient-to-r from-[#ffc40e] to-yellow-500 
                                rounded-full flex-shrink-0"
                    ></div>
                    <span className="text-xs text-[#102e4f] font-medium line-clamp-1">
                      {highlight}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-1
                            px-3 py-2 rounded-xl  border border-[var(--primary-color)]/20 shadow-sm"
          >
            <Star className="w-4 h-4 text-[#ffc40e] fill-current" />
            <span className="text-sm font-bold text-[#102e4f]">
              {formatRating()}
            </span>
            <span className="text-xs text-gray-500">({tour.totalReviews})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
