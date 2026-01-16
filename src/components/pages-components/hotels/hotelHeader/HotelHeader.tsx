"use client";
import { MapPinIcon } from "lucide-react";
import React, { useMemo } from "react";

interface HotelHeaderProps {
  data: {
    name: string;
    nameAr: string;
    address: string;
    addressAr: string;
    starRating: number;
    rating?: {
      average?: number;
      totalReviews?: number;
    };
    coordinates?: {
      latitude?: number;
      longitude?: number;
    };
  };
  currentlang: string;
}

export default function HotelHeader({ data, currentlang }: HotelHeaderProps) {
  // Build map link if coordinates or address available
  const mapsUrl = useMemo(() => {
    const lat = data?.coordinates?.latitude;
    const lng = data?.coordinates?.longitude;
    if (typeof lat === "number" && typeof lng === "number") {
      return `https://www.google.com/maps?q=${lat},${lng}`;
    }
    const addr = currentlang === "en" ? data?.address : data?.addressAr;
    return addr
      ? `https://www.google.com/maps?q=${encodeURIComponent(addr)}`
      : null;
  }, [data, currentlang]);

  const renderStars = (rating: number) => {
    return Array.from({ length: data.starRating }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${
          i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  // Rating helpers for the header redesign


  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 mb-6">
      {/* Top row: title, address, actions */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 truncate">
            {currentlang === "en" ? data.name : data.nameAr}
          </h1>
          <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
            <MapPinIcon className="w-4 h-4" />
            <span className="truncate">
              {currentlang === "en" ? data.address : data.addressAr}
            </span>
            {mapsUrl && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--primary-color)] hover:underline"
              >
                {currentlang === "en" ? "View on map" : "عرض على الخريطة"}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom row: rating summary and stars */}
      <div className="mt-3 flex flex-wrap items-center gap-3 md:gap-6">
        <div className="flex items-center gap-2">
          {renderStars(data.starRating)}
          <span className="text-sm text-gray-600">
            ({data.starRating} {currentlang === "en" ? "stars" : "نجوم"})
          </span>
        </div>
      </div>
    </div>
  );
}
