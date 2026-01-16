"use client";
import { SingleHotelData } from "@/types/singleHotelTypes";
import React, { useState } from "react";
import {
  Wifi,
  Car,
  Waves,
  Dumbbell,
  Bath,
  Utensils,
  Martini,
  Bell,
  ConciergeBell,
  Briefcase,
  Presentation,
  Bus,
  Dog,
  Snowflake,
  Thermometer,
  WashingMachine,
  Shirt,
  Shield,
  Accessibility,
  Sun,
  MountainSnow,
  CircleEllipsis,
  Baby,
  Earth,
  Dice5,
  Music,
} from "lucide-react";

const amenityIcons: Record<string, unknown> = {
  wifi: Wifi,
  parking: Car,
  pool: Waves,
  gym: Dumbbell,
  spa: Bath,
  restaurant: Utensils,
  bar: Martini,
  room_service: Bell,
  concierge: ConciergeBell,
  business_center: Briefcase,
  conference_rooms: Presentation,
  airport_shuttle: Bus,
  pet_friendly: Dog,
  air_conditioning: Snowflake,
  heating: Thermometer,
  laundry: WashingMachine,
  dry_cleaning: Shirt,
  safe: Shield,
  elevator: Earth,
  wheelchair_accessible: Accessibility,
  beach_access: Sun,
  ski_access: MountainSnow,
  golf_course: Earth,
  tennis_court: CircleEllipsis,
  kids_club: Baby,
  babysitting: Earth,
  casino: Dice5,
  nightclub: Music,
};

export default function HotelAmenitiesSection({
  data,
  currentlang,
}: {
  data: SingleHotelData;
  currentlang: string;
}) {
  const [showAll, setShowAll] = useState(false);
  const limit = 16;
  const amenities = data?.amenities || [];
  const visibleAmenities = showAll ? amenities : amenities.slice(0, limit);

  return (
    <div>
      {amenities.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 border border-gray-100">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold text-gray-900">
              {currentlang === "en" ? "Amenities" : "خدمات"}
            </h2>
            <span className="text-sm text-gray-500">
              {amenities.length} {currentlang === "en" ? "items" : "خدمة"}
            </span>
          </div>

          {/* Amenities list */}
          <ul className="flex flex-wrap items-center gap-2 md:gap-3">
            {visibleAmenities.map((amenity, index: number) => {
              const Icon = (amenityIcons[amenity.key] as React.ComponentType<
                React.SVGProps<SVGSVGElement>
              >) || undefined;
              return (
                <li
                  key={`${amenity.key}-${index}`}
                  className="group flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 text-gray-700 text-sm hover:border-[var(--primary-color)]/50 hover:shadow-sm transition-all"
                  title={currentlang === "en" ? amenity.name : amenity.nameAr}
                >
                  {Icon ? (
                    <Icon className="w-4 h-4 text-[var(--primary-color)]" />
                  ) : (
                    <span className="w-4 h-4 rounded-full bg-gray-100" />
                  )}
                  <span className="leading-none">
                    {currentlang === "en" ? amenity.name : amenity.nameAr}
                  </span>
                </li>
              );
            })}
          </ul>

          {/* Toggle button */}
          {amenities.length > limit && (
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowAll((s) => !s)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary-color)] hover:text-[var(--secondary-color)]"
              >
                {showAll
                  ? currentlang === "en" ? "Show less" : "إظهار أقل"
                  : currentlang === "en" ? "Show all" : "إظهار الكل"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
