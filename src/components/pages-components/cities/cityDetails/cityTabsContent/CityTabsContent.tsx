"use client";
import React, { useState } from "react";
import CityTabs from "../cityTabs/CityTabs";
import CityOverview from "../cityOverview/CityOverview";
import CityAttractions from "../cityAttractions/CityAttractions";
import CityWeather from "../cityWeather/CityWeather";
import CityGallery from "../cityGallery/CityGallery";
import { City } from "@/types/citiesTypes";

interface Tab {
  id: string;
  labelEn: string;
  labelAr: string;
}

interface Props {
  tabs: Tab[];
  currentLang: string;
  city: City;
}

export default function CityTabsContent({ tabs, currentLang, city }: Props) {
  const [activeTab, setActiveTab] = useState("overview");

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <CityOverview data={city} currentLang={currentLang} />;
      case "attractions":
        return <CityAttractions data={city} currentLang={currentLang} />;
      case "weather":
        return <CityWeather data={city} currentLang={currentLang} />;
      case "gallery":
        return <CityGallery data={city} currentLang={currentLang} />;
      default:
        return <CityOverview data={city} currentLang={currentLang} />;
    }
  };

  return (
    <>
      {/* Navigation Tabs */}
      <CityTabs
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLang={currentLang}
      />

      {/* Content */}
      <div className="container mx-auto py-8 px-4 md:px-0">
        {renderTabContent()}
      </div>
    </>
  );
}
