"use client";
import { Building } from "lucide-react";
import CityCard from "@/components/pages-components/countries/countryCityCard/CityCard";
import { CountryDetails } from "@/types/countryDetailsTypes";

interface CountryCitiesProps {
  country: CountryDetails;
  currentLang: string;
}

export default function CountryCities({ country, currentLang }: CountryCitiesProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        {currentLang === "en" ? "Cities to Visit" : "المدن التي يجب زيارتها"}
      </h2>

      {country.cities && country.cities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {country.cities.map((city) => (
            <CityCard key={city._id} city={city} lang={currentLang} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Building className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            {currentLang === "en" ? "No cities available" : "لا توجد مدن متاحة"}
          </p>
        </div>
      )}
    </div>
  );
}

