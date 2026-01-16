"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface Root {
  itinerary: Itinerary[];
}

export interface Itinerary {
  day: number;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  activities: Activity[];
  meals: Meal[];
  images: [];
  _id: string;
}

export interface Activity {
  name: string;
  nameAr: string;
  time: string;
  duration: string;
  _id: string;
}

export interface Meal {
  en: string;
  ar: string;
  _id: string;
}

const ItineraryTimeline = ({
  itinerary,
  currentLang = "en",
}: {
  itinerary: Itinerary[];
  currentLang: string;
}) => {
  const [expandedDay, setExpandedDay] = useState(1);

  const toggleDay = (dayNumber: number) => {
    setExpandedDay(expandedDay === dayNumber ? 0 : dayNumber);
  };

  return (
    <div className=" rounded-2xl md:rounded-3xl overflow-hidden shadow-lg  mt-8 md:mt-10 lg:mt-12 p-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        {currentLang === "ar" ? "البرنامج اليومي" : "Itinerary"}
      </h2>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-2 top-0 bottom-0 w-px bg-[var(--secondary-color)]/30"></div>

        {itinerary.length === 0 && (
          <p className="text-gray-500">
            {currentLang === "ar"
              ? "لا يوجد برنامج متاح لهذا الباقة."
              : "No itinerary available for this package."}
          </p>
        )}
        {itinerary.map((day) => (
          <div key={day._id} className="relative mb-6">
            {/* Timeline dot */}
            <div className="absolute pb-2 left-0 w-5 h-5 bg-[var(--secondary-color)] rounded-full border-4 border-white shadow-sm transition-all duration-300"></div>

            {/* Content */}
            <div className="ml-12 ms-4 px-4 rounded-2xl border border-black/10 shadow-lg">
              <div
                className="flex items-center justify-between cursor-pointer py-2"
                onClick={() => toggleDay(day.day)}
              >
                <div>
                  <span className="text-xs text-gray-500 font-medium">
                    {currentLang === "ar" ? "يوم" : "Day"} {day.day}
                  </span>
                  <h3 className="text-[var(--primary-color)] font-bold text-xl">
                    {currentLang === "ar" ? day.titleAr : day.title}
                  </h3>
                </div>
                {expandedDay === day.day ? (
                  <ChevronUp className="w-4 h-4 text-gray-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                )}
              </div>

              {/* Expanded content */}
              {expandedDay === day.day && (
                <p className="text-gray-600 p-3 text-sm leading-relaxed">
                  {currentLang === "ar" ? day.descriptionAr : day.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ItineraryTimeline;
