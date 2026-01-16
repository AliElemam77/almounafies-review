"use client";
import React from "react";

interface Tab {
  id: string;
  labelEn: string;
  labelAr: string;
}

interface CityTabsProps {
  tabs: Tab[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentLang: string;
}

export default function CityTabs({
  tabs,
  activeTab,
  setActiveTab,
  currentLang,
}: CityTabsProps) {
  return (
    <div className="bg-white sticky top-0 z-20 shadow-sm">
      <div className="container mx-auto ">
        <div className={`flex overflow-x-auto scrollbar-hide`}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-3 md:px-6 text-sm md:text-base font-medium whitespace-nowrap transition-colors border-b-2 flex-shrink-0 ${
                  isActive
                    ? "border-[var(--primary-color)] text-[var(--primary-color)]"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {currentLang === "en" ? tab.labelEn : tab.labelAr}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
