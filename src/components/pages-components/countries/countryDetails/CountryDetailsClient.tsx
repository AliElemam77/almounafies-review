"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import CountryHero from "../countryDetails/CountryHero";
import CountryNavigation from "../countryDetails/CountryNavigation";
import CountryOverview from "../countryDetails/CountryOverview";
import CountryCities from "../countryDetails/CountryCities";
import CountryAttractions from "../countryDetails/CountryAttractions";
import { CountryDetails } from "@/types/countryDetailsTypes";

interface CountryDetailsClientProps {
  country: CountryDetails;
  lang: string;
}

export default function CountryDetailsClient({
  country,
  lang,
}: CountryDetailsClientProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const currentLang = lang;

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <CountryOverview country={country} currentLang={currentLang} />;
      case "cities":
        return <CountryCities country={country} currentLang={currentLang} />;
      case "attractions":
        return (
          <CountryAttractions country={country} currentLang={currentLang} />
        );
      default:
        return <CountryOverview country={country} currentLang={currentLang} />;
    }
  };

  return (
    <div className="min-h-screen">
      <CountryHero country={country} currentLang={currentLang} />
      <CountryNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLang={currentLang}
      />
      <div className="container mx-auto  py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {renderTabContent()}
        </motion.div>
      </div>
    </div>
  );
}
