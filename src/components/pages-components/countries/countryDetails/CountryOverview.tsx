"use client";
import { motion } from "framer-motion";
import { Globe, DollarSign, Languages, } from "lucide-react";
import { CountryDetails } from "@/types/countryDetailsTypes";

interface CountryOverviewProps {
  country: CountryDetails;
  currentLang: string;
}

export default function CountryOverview({
  country,
  currentLang,
}: CountryOverviewProps) {
  const stats = [
    {
      icon: Globe,
      value: country.continent,
      label: currentLang === "en" ? "Continent" : "القارة",
    },
    {
      icon: DollarSign,
      value: country.currency,
      label: currentLang === "en" ? "Currency" : "العملة",
    },
    {
      icon: Languages,
      value: country.language,
      label: currentLang === "en" ? "Language" : "اللغة",
    },

  ];

  return (
    <div className="space-y-8">
      {/* Country Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="bg-[var(--primary-color)]/10 p-3 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-[var(--primary-color)]" />
                </div>
                <div>
                  <span className="text-lg font-bold text-gray-900 group-hover:text-[var(--primary-color)] transition-colors duration-300">
                    {stat.value}
                  </span>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-[var(--primary-color)] p-2 rounded-full">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            {currentLang === "en"
              ? "Overview of Tourism in " + country.name.split("–")[0].trim().split(" ").at(-1)
              : "نظرة عامة على السياحة في " + country.nameAr.split("–")[0].trim().split(" ").at(-1)}
          </h2>
        </div>
        <div className="relative">
          <div
            className="text-gray-700 leading-relaxed text-editor"
            dangerouslySetInnerHTML={{
              __html:
                currentLang === "en"
                  ? country.description.replace("<br>", "")
                  : country.descriptionAr.replace("<br>", ""),
            }}
          />
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>
                {currentLang === "en" ? "Country Code:" : "رمز الدولة:"}{" "}
                {country.code}
              </span>
            </div>
            {country.coordinates && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>
                  {currentLang === "en" ? "Coordinates:" : "الإحداثيات:"}
                  {country.coordinates.latitude.toFixed(2)},{" "}
                  {country.coordinates.longitude.toFixed(2)}
                </span>
              </div>
            )}
            {country.cities && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>
                  {currentLang === "en" ? "Cities:" : "المدن:"}{" "}
                  {country.cities.length}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
