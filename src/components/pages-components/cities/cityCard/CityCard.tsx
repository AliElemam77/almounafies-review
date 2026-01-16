import React from "react";
import Link from "next/link";
import { Sun, Cloud } from "lucide-react";
import { City } from "@/types/citiesTypes";
import parse from "html-react-parser";

const CityCard = ({ city, lang }: { city: City; lang: string }) => {
  const isAr = lang === "ar";

  const getCityName = () => (isAr ? city.nameAr : city.name);
  const getDescription = () => (isAr ? city.descriptionAr : city.description);
  const getImageUrl = () =>
    city.images?.[0]?.url ? `${city.images[0].url}` : "/assets/placeholder.jpg";

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes("sun") || lowerCondition.includes("clear")) {
      return <Sun className="w-4 h-4 text-amber-400" />;
    }
    return <Cloud className="w-4 h-4 text-blue-200" />;
  };

  return (
    <div className="relative rounded-3xl overflow-hidden h-96 shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-4 hover:scale-[1.02] bg-gray-100 group cursor-pointer">
      {/* Clickable Overlay */}
      <Link
        href={`/${lang}/cities/${city.seo.slugUrl}`}
        className="absolute inset-0 z-10"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
          style={{ backgroundImage: `url(${getImageUrl()})` }}
        />

        {/* Enhanced Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-85 group-hover:opacity-75 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--secondary-color)]/20 via-transparent to-[var(--primary-color)]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="absolute inset-0 bg-gradient-to-tl from-[var(--primary-color)]/10 via-transparent to-[var(--secondary-color)]/10 opacity-0 group-hover:opacity-80 transition-opacity duration-1000" />

        {/* Floating Weather Badge */}
        {city.weather && (
          <div className="absolute top-4 right-4 z-30">
            <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md rounded-full px-4 py-2 text-sm shadow-lg border border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:bg-white">
              {getWeatherIcon(city.weather.condition)}
              <span className="font-bold text-gray-800">
                {city.weather.currentTemp}°C
              </span>
            </div>
          </div>
        )}
      </Link>

      {/* Enhanced Description + Best Time (not clickable) */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 pointer-events-none">
        <div className="space-y-3">
          <div className="  rounded-2xl px-3   shadow-xl transition-all duration-500 ">
            <div className="text-white text-sm leading-relaxed line-clamp-2 font-medium">
              {getCityName()}
            </div>
          </div>
          {/* Description */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-5 border border-white/20 shadow-xl transition-all duration-500 group-hover:bg-black/30 group-hover:border-white/30">
            <div className="text-white text-sm leading-relaxed line-clamp-2 font-medium">
              {parse(getDescription() || "")}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Border Effects */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-blue-400/50 group-hover:to-purple-400/50 transition-all duration-700" />
      <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-white/40 transition-all duration-700 delay-100" />

      {/* Multiple Shine Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1200" />
      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-400/20 to-transparent transform skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-1000 delay-300" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/15 to-transparent transform -skew-x-6 -translate-x-full group-hover:translate-x-full transition-transform duration-1500 delay-150" />

      {/* Corner Accent */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-white/20 to-transparent rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Bottom Gradient Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-[var(--primary-color)] via-[var(--secondary-color)] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-700 rounded-b-3xl" />
    </div>
  );
};

export default CityCard;
