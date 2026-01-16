import React from "react";
import { Star, MapPin, ArrowUpRight, Crown } from "lucide-react";
import { Hotel } from "@/types/hotelsTypes";
import Link from "next/link";

const HotelCard = ({ hotelData, lang }: { hotelData: Hotel; lang: string }) => {
  const currentLang = lang;

  const defaultImageUrl = "/assets/placeholder.jpg";
  const bgImage = hotelData.images.coverImage
    ? `${hotelData.images.coverImage.url}`
    : defaultImageUrl;

  return (
    <Link
      href={`${lang}/hotels/${hotelData.seo.slugUrl}`}
      className="group block"
    >
      <div className="relative rounded-3xl overflow-hidden h-96 shadow-xl hover:shadow-2xl transition-all duration-700 transform  bg-gray-100">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 group-hover:scale-125 group-hover:rotate-2"
          style={{ backgroundImage: `url(${bgImage})` }}
        />

        {/* Simple Overlay */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-opacity duration-500" />

        {/* Top Section */}
        <div className="absolute top-4 left-4 right-4 flex justify-start items-start z-10">
          {/* Category Badge */}
          <div className="bg-[var(--primary-color)] text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl  flex items-center gap-2">
            <Crown className="w-3 h-3" />
            <span>
              {currentLang === "en" ? hotelData.category : hotelData.categoryAr}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          {/* Hotel Name with Enhanced Styling */}
          <div className="mb-4 transform group-hover:translate-y-0 translate-y-2 transition-transform duration-500">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-black text-2xl text-white drop-shadow-lg transition-all duration-500">
                {currentLang === "en" ? hotelData.name : hotelData.nameAr}
              </h3>
              <div className="opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500">
                <ArrowUpRight className="w-6 h-6 text-[var(--secondary-color)]" />
              </div>
            </div>
          </div>

          {/* Enhanced Expandable Content */}
          <div className="overflow-hidden transition-all duration-700 max-h-40">
            <div className="space-y-4 transition-transform duration-500">
              {/* Location with Background */}
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-white/95">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {currentLang === "en"
                      ? hotelData?.country?.name
                      : hotelData?.country?.nameAr}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(hotelData.starRating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-white font-bold text-sm">
                    {hotelData.starRating}
                  </span>
                  <span className="text-white/80 text-xs">
                    ({hotelData.rating.totalReviews}{" "}
                    {currentLang === "en" ? "reviews" : "تقييم"})
                  </span>
                </div>
              </div>

              {/* Enhanced Amenities */}
              <div className="flex gap-2 flex-wrap">
                {hotelData.amenities.length === 0 ? (
                  <span className="text-xs bg-white/20 text-white/80 rounded-full px-3 py-1"></span>
                ) : (
                  hotelData.amenities.slice(0, 3).map((amenity, index) => (
                    <span
                      key={index}
                      className="text-xs bg-[var(--primary-color)]/20 text-white rounded-full px-3 py-1.5 font-medium border border-white/30 hover:bg-[var(--primary-color)] transition-all duration-300"
                    >
                      {currentLang === "en" ? amenity.name : amenity.nameAr}
                    </span>
                  ))
                )}
                {hotelData.amenities.length > 3 && (
                  <span className="text-xs bg-white/20 text-white/80 rounded-full px-3 py-1.5 font-medium">
                    +{hotelData.amenities.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Border Effects */}
        <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/30 transition-all duration-700" />
        <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-[var(--secondary-color)]/50 transition-all duration-700 delay-100" />

        {/* Shine Effects */}
        <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        <div className="absolute inset-0 bg-[var(--secondary-color)]/20 transform skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-1000 delay-200" />
      </div>
    </Link>
  );
};

export default HotelCard;
