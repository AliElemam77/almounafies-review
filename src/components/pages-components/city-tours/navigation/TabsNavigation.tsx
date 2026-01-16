"use client";
import React from "react";



interface TabsNavigationProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
  currentLang: string;
}

const TabsNavigation: React.FC<TabsNavigationProps> = ({
  activeTab,
  setActiveTab,
  currentLang,
}) => {
      const tabs = [
    { id: "overview", labelEn: "Overview", labelAr: "نظرة عامة" },
    { id: "itinerary", labelEn: "Itinerary", labelAr: "البرنامج" },
  ];

  return (
    <div className="bg-white sticky top-0 z-10">
      <div className="container mx-auto px-4 bg-white">
        <div className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? "border-[var(--primary-color)] text-[var(--primary-color)]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {currentLang === "en" ? tab.labelEn : tab.labelAr}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabsNavigation;
