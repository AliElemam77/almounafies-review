'use client'
import { CityTour } from "@/types/cityToursTypes";
import Tabs from "../../cityTourTabs/Tabs";
import TabsNavigation from "../../navigation/TabsNavigation";
import { useState } from "react";

export function CityDetailsContent({
  lang,
  data,
}: {
  lang: string;
  data: CityTour;
}) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div>
      {/* Tabs Navigation */}
      <TabsNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLang={lang}
      />

      {/* Content */}
      <Tabs currentLang={lang} activeTab={activeTab} data={data} />
    </div>
  );
}
