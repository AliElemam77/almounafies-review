"use client";
import { motion } from "framer-motion";
import { Globe, Building, Camera } from "lucide-react";

interface CountryNavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentLang: string;
}

export default function CountryNavigation({
  activeTab,
  setActiveTab,
  currentLang,
}: CountryNavigationProps) {
  const tabs = [
    { id: "overview", labelEn: "Overview", labelAr: "نظرة عامة", icon: Globe },
    { id: "cities", labelEn: "Cities", labelAr: "المدن", icon: Building },
    {
      id: "attractions",
      labelEn: "Attractions",
      labelAr: "المعالم",
      icon: Camera,
    },
  ];

  return (
    <div className="bg-white/95 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-200">
      <div className="container mx-auto">
        <div className="flex px-4 md:px-0 overflow-x-auto scrollbar-hide gap-5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-1 md:gap-2 py-4  md:px-4 transition-all duration-300 whitespace-nowrap group flex-shrink-0 ${
                  activeTab === tab.id
                    ? "text-[var(--primary-color)]"
                    : "text-gray-600 hover:text-[var(--primary-color)]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 md:w-5 md:h-5 transition-all duration-300 ${
                    activeTab === tab.id ? "scale-110" : "group-hover:scale-105"
                  }`}
                />
                <span className="font-medium text-sm md:text-base">
                  {currentLang === "en" ? tab.labelEn : tab.labelAr}
                </span>

                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)]"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
