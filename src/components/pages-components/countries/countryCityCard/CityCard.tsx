import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Sun, Cloud } from "lucide-react";
import { City } from "@/types/countryDetailsTypes";

const CityCard = ({ city, lang }: { city: City; lang: string }) => {
  const currentLang = lang;
  const isArabic = currentLang === "ar";

  const getCityName = () => (isArabic ? city.nameAr : city.name);
  const getDescription = () =>
    isArabic ? city.descriptionAr : city.description;
  const getImageUrl = () =>
    city.images?.[0]?.url ? `${city.images[0].url}` : "/assets/placeholder.jpg";

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes("sun") || lowerCondition.includes("clear")) {
      return <Sun className="w-4 h-4 text-amber-500" />;
    }
    return <Cloud className="w-4 h-4 text-slate-500" />;
  };

  return (
    <Link href={`/${lang}/cities/${city.seo.slugUrl}`} className="block group">
      <div
        className="bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden 
                      shadow-lg border border-white/20 
                      hover:shadow-2xl hover:shadow-blue-500/10
                      transition-all duration-700 ease-out 
                      hover:scale-[1.02] hover:-translate-y-2
                      cursor-pointer relative"
      >
        {/* City Image Section */}
        <div className="relative h-40 md:h-48 overflow-hidden">
          <Image
            src={getImageUrl()}
            alt={
              isArabic
                ? city.images?.[0]?.alt ?? ""
                : city?.images?.[0]?.alt ?? " "
            }
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-all duration-700 ease-out 
                       group-hover:scale-110 group-hover:brightness-110"
          />

          {/* Animated gradient overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-t 
                          from-black/70 via-black/20 to-transparent
                          group-hover:from-black/50 group-hover:via-black/10
                          transition-all duration-700"
          />

          {/* City name and coordinates */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="transform transition-all duration-500 group-hover:-translate-y-1">
              <h3
                className="text-xl font-bold text-white mb-1 drop-shadow-lg
                             group-hover:text-yellow-100 transition-colors duration-300"
              >
                {getCityName()}
              </h3>
              <div
                className="flex items-center gap-2 text-white/90 text-sm w-fit
                              backdrop-blur-md bg-white/10 rounded-full px-3 py-1
                              border border-white/20
                              group-hover:bg-white/20 transition-all duration-300"
              >
                <MapPin className="w-3 h-3" />
                <span className="font-medium flex gap-4">
                  {city.coordinates.latitude.toFixed(2)},{" "}
                  {city.coordinates.longitude.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Weather badge in top right */}
          {city.weather && (
            <div
              className="absolute top-4 left-4 
                            backdrop-blur-xl bg-white/20 rounded-2xl  px-4 py-1 
                            border border-white/30 shadow-lg
                            transform transition-all duration-500 
                            group-hover:scale-105 group-hover:bg-white/30"
            >
              <div className="flex items-center gap-2 text-white">
                {getWeatherIcon(city.weather.condition)}
                <span className="font-bold text-lg">
                  {city.weather.currentTemp}°C
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-4 space-y-4">
          {/* Description */}
          <div className="transform transition-all duration-500 group-hover:translate-x-1">
            <p
              className="text-gray-600 leading-relaxed text-sm md:text-base line-clamp-3
                          group-hover:text-gray-700 transition-colors duration-300 truncate"
              dangerouslySetInnerHTML={{ __html: getDescription() }}
            ></p>
          </div>

          {/* Best Time to Visit */}
          {city.bestTimeToVisit && (
            <div
              className="bg-[var(--primary-color)]/4 rounded-xl p-4
                            transform transition-all duration-500 delay-200"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-[var(--primary-color)]/5 rounded-xl">
                  <Calendar className="w-4 h-4 text-[var(--primary-color)]" />
                </div>
                <h4 className="font-semibold text-[var(--primary-color)]">
                  {isArabic ? "أفضل وقت للزيارة" : "Best Time to Visit"}
                </h4>
              </div>

              <p className="text-sm text-[var(--primary-color)] mb-3 leading-relaxed ">
                {isArabic
                  ? city.bestTimeToVisit.descriptionAr
                  : city.bestTimeToVisit.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {city.bestTimeToVisit.months.slice(0, 6).map((month, index) => (
                  <span
                    key={index}
                    className=" 
                               text-[var(--primary-color)] text-xs px-3 py-1.5 rounded-full 
                               font-medium border border-[var(--primary-color)]/30
                               transform transition-all duration-300 hover:scale-105 hover:shadow-sm"
                  >
                    {month.slice(0, 3)}
                  </span>
                ))}
                {city.bestTimeToVisit.months.length > 6 && (
                  <span
                    className="text-xs text-[var(--primary-color)] px-3 py-1.5 
                                   bg-[var(--secondary-color)]/10 rounded-full border border-[var(--primary-color)]/30"
                  >
                    +{city.bestTimeToVisit.months.length - 6} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Subtle hover glow effect */}
        <div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 
                        transition-opacity duration-700 pointer-events-none
                        shadow-[inset_0_0_30px_rgba(59,130,246,0.1)]"
        />
      </div>
    </Link>
  );
};

export default CityCard;
