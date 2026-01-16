/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRightLeft,
  Calendar,
  Users,
  Search,
  Plus,
  Minus,
  Plane,
  ChevronDown,
} from "lucide-react";

interface FlightSearchData {
  tripType: "one-way" | "round-trip";
  origin: {
    city: string;
    cityAr: string;
    airport: string;
    airportCode: string;
  };
  destination: {
    city: string;
    cityAr: string;
    airport: string;
    airportCode: string;
  };
  departureDate: string;
  returnDate?: string;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  travelClass: "economy" | "premium-economy" | "business" | "first";
  travelCompany?: string;
}

interface SearchStepProps {
  searchData: FlightSearchData;
  setSearchData: React.Dispatch<React.SetStateAction<FlightSearchData>>;
  popularDestinations: Array<{
    city: string;
    cityAr: string;
    airport: string;
    airportCode: string;
  }>;
  handleDestinationSelect: (
    destination: any,
    type: "origin" | "destination"
  ) => void;
  handlePassengerChange: (
    type: "adults" | "children" | "infants",
    increment: boolean
  ) => void;
  swapDestinations: () => void;
  handleSearch: () => void;
  currentLang: string;
}

const SearchStep: React.FC<SearchStepProps> = ({
  searchData,
  setSearchData,
  popularDestinations,
  handleDestinationSelect,
  handlePassengerChange,
  swapDestinations,
  handleSearch,
  currentLang,
}) => {
  const [showOriginDropdown, setShowOriginDropdown] = useState(false);
  const [showDestinationDropdown, setShowDestinationDropdown] = useState(false);
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);

  const travelClasses = [
    { value: "economy", labelEn: "Economy", labelAr: "الدرجة الاقتصادية" },
    {
      value: "premium-economy",
      labelEn: "Premium Economy",
      labelAr: "الدرجة الاقتصادية المميزة",
    },
    { value: "business", labelEn: "Business", labelAr: "درجة رجال الأعمال" },
    { value: "first", labelEn: "First Class", labelAr: "الدرجة الأولى" },
  ];

  const airlines = [
    { value: "", labelEn: "Any Airline", labelAr: "أي شركة طيران" },
    { value: "saudia", labelEn: "Saudia", labelAr: "الخطوط السعودية" },
    { value: "emirates", labelEn: "Emirates", labelAr: "طيران الإمارات" },
    { value: "qatar", labelEn: "Qatar Airways", labelAr: "الخطوط القطرية" },
    { value: "etihad", labelEn: "Etihad Airways", labelAr: "طيران الاتحاد" },
    { value: "flydubai", labelEn: "flydubai", labelAr: "فلاي دبي" },
    { value: "flynas", labelEn: "flynas", labelAr: "طيران ناس" },
    { value: "egyptair", labelEn: "EgyptAir", labelAr: "مصر للطيران" },
    { value: "turkish", labelEn: "Turkish Airlines", labelAr: "الخطوط التركية" },
  ];

  const getPassengerText = () => {
    const { adults, children, infants } = searchData.passengers;
    if (currentLang === "ar") {
      let text = `${adults} بالغ`;
      if (children > 0) text += `, ${children} طفل`;
      if (infants > 0) text += `, ${infants} رضيع`;
      return text;
    } else {
      let text = `${adults} Adult${adults > 1 ? "s" : ""}`;
      if (children > 0)
        text += `, ${children} Child${children > 1 ? "ren" : ""}`;
      if (infants > 0) text += `, ${infants} Infant${infants > 1 ? "s" : ""}`;
      return text;
    }
  };

  // Ref for passenger dropdown
  const passengerDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        passengerDropdownRef.current &&
        !passengerDropdownRef.current.contains(event.target as Node)
      ) {
        setShowPassengerDropdown(false);
      }
    };

    if (showPassengerDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPassengerDropdown]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full  mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--primary-color)] mb-2">
            {currentLang === "en" ? "Search Flights" : "البحث عن الرحلات"}
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            {currentLang === "en"
              ? "Find the best flights for your journey"
              : "ابحث عن أفضل الرحلات لسفرك"}
          </p>
        </div>

        {/* Trip Type */}
        <div className="mb-8">
          <div className="flex gap-2 justify-center bg-gray-100 p-1 rounded-xl max-w-md mx-auto">
            <button
              onClick={() =>
                setSearchData((prev) => ({ ...prev, tripType: "round-trip" }))
              }
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                searchData.tripType === "round-trip"
                  ? "bg-[var(--primary-color)] text-white shadow-md"
                  : "text-gray-600 hover:text-[var(--primary-color)]"
              }`}
            >
              {currentLang === "en" ? "Round Trip" : "ذهاب وعودة"}
            </button>
            <button
              onClick={() =>
                setSearchData((prev) => ({ ...prev, tripType: "one-way" }))
              }
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                searchData.tripType === "one-way"
                  ? "bg-[var(--primary-color)] text-white shadow-md"
                  : "text-gray-600 hover:text-[var(--primary-color)]"
              }`}
            >
              {currentLang === "en" ? "One Way" : "ذهاب فقط"}
            </button>
          </div>
        </div>

        {/* Flight Search Form */}
        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          {/* First Row: Origin, Swap, Destination */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-end mb-4">
            {/* Origin */}
            <div className="relative md:col-span-1 lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline me-2" />
                {currentLang === "en" ? "From" : "من"}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={
                    currentLang === "en"
                      ? searchData.origin.city
                      : searchData.origin.cityAr
                  }
                  onClick={() => setShowOriginDropdown(!showOriginDropdown)}
                  placeholder={
                    currentLang === "en"
                      ? "Select origin"
                      : "اختر نقطة الانطلاق"
                  }
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] cursor-pointer transition-all duration-300 bg-white"
                  readOnly
                />
                {showOriginDropdown && (
                  <div className="absolute top-full left-0 right-0 bg-white border-2 border-gray-200 rounded-xl shadow-xl z-10 max-h-60 overflow-y-auto mt-1">
                    {popularDestinations.map((dest, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          handleDestinationSelect(dest, "origin");
                          setShowOriginDropdown(false);
                        }}
                        className="p-4 hover:bg-[var(--primary-color)]/5 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors duration-200"
                      >
                        <div className="font-medium text-[var(--primary-color)]">
                          {currentLang === "en" ? dest.city : dest.cityAr}
                        </div>
                        <div className="text-sm text-gray-600">
                          {dest.airport} ({dest.airportCode})
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex items-end justify-center md:col-span-1">
              <button
                onClick={swapDestinations}
                className="p-4 bg-white border-2 border-gray-200 hover:bg-[var(--primary-color)] hover:text-white hover:border-[var(--primary-color)] rounded-xl transition-all duration-300 shadow-sm"
              >
                <ArrowRightLeft className="w-5  h-5" />
              </button>
            </div>

            {/* Destination */}
            <div className="relative md:col-span-1 lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline me-2" />
                {currentLang === "en" ? "To" : "إلى"}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={
                    currentLang === "en"
                      ? searchData.destination.city
                      : searchData.destination.cityAr
                  }
                  onClick={() =>
                    setShowDestinationDropdown(!showDestinationDropdown)
                  }
                  placeholder={
                    currentLang === "en" ? "Select destination" : "اختر الوجهة"
                  }
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] cursor-pointer transition-all duration-300 bg-white"
                  readOnly
                />
                {showDestinationDropdown && (
                  <div className="absolute top-full left-0 right-0 bg-white border-2 border-gray-200 rounded-xl shadow-xl z-10 max-h-60 overflow-y-auto mt-1">
                    {popularDestinations.map((dest, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          handleDestinationSelect(dest, "destination");
                          setShowDestinationDropdown(false);
                        }}
                        className="p-4 hover:bg-[var(--primary-color)]/5 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors duration-200"
                      >
                        <div className="font-medium text-[var(--primary-color)]">
                          {currentLang === "en" ? dest.city : dest.cityAr}
                        </div>
                        <div className="text-sm text-gray-600">
                          {dest.airport} ({dest.airportCode})
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Second Row: Passengers, Dates, Class, Search */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            {/* Passengers */}
            <div className="relative" ref={passengerDropdownRef}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="w-4 h-4 inline me-2" />
                {currentLang === "en" ? "Passengers" : "المسافرون"}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={getPassengerText()}
                  onClick={() =>
                    setShowPassengerDropdown(!showPassengerDropdown)
                  }
                  placeholder={
                    currentLang === "en"
                      ? "Select passengers"
                      : "اختر المسافرين"
                  }
                  className="w-full p-4 pr-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] cursor-pointer transition-all duration-300 bg-white font-medium"
                  readOnly
                />
                <ChevronDown
                  className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 transition-transform duration-200 ${
                    showPassengerDropdown ? "rotate-180" : ""
                  }`}
                />
                {showPassengerDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 right-0 bg-white border-2 border-gray-200 rounded-xl shadow-xl z-20 p-6 mt-1 min-w-[300px]"
                  >
                    {/* Header with close button */}
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                      <h3 className="font-semibold text-[var(--primary-color)]">
                        {currentLang === "en" ? "Passengers" : "المسافرون"}
                      </h3>
                      <button
                        onClick={() => setShowPassengerDropdown(false)}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
                      >
                        <span className="text-gray-600 text-lg">×</span>
                      </button>
                    </div>

                    {/* Adults */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-medium text-gray-900">
                          {currentLang === "en" ? "Adults" : "البالغون"}
                        </div>
                        <div className="text-sm text-gray-600">
                          {currentLang === "en" ? "12+ years" : "12+ سنة"}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handlePassengerChange("adults", false)}
                          disabled={searchData.passengers.adults <= 1}
                          className="w-10 h-10 rounded-full bg-[var(--primary-color)]/10 hover:bg-[var(--primary-color)]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
                        >
                          <Minus className="w-4 h-4 text-[var(--primary-color)]" />
                        </button>
                        <span className="w-10 text-center font-medium text-[var(--primary-color)]">
                          {searchData.passengers.adults}
                        </span>
                        <button
                          onClick={() => handlePassengerChange("adults", true)}
                          disabled={searchData.passengers.adults >= 9}
                          className="w-10 h-10 rounded-full bg-[var(--primary-color)]/10 hover:bg-[var(--primary-color)]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
                        >
                          <Plus className="w-4 h-4 text-[var(--primary-color)]" />
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-medium text-gray-900">
                          {currentLang === "en" ? "Children" : "الأطفال"}
                        </div>
                        <div className="text-sm text-gray-600">
                          {currentLang === "en" ? "2-11 years" : "2-11 سنة"}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            handlePassengerChange("children", false)
                          }
                          disabled={searchData.passengers.children <= 0}
                          className="w-10 h-10 rounded-full bg-[var(--primary-color)]/10 hover:bg-[var(--primary-color)]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
                        >
                          <Minus className="w-4 h-4 text-[var(--primary-color)]" />
                        </button>
                        <span className="w-10 text-center font-medium text-[var(--primary-color)]">
                          {searchData.passengers.children}
                        </span>
                        <button
                          onClick={() =>
                            handlePassengerChange("children", true)
                          }
                          disabled={searchData.passengers.children >= 8}
                          className="w-10 h-10 rounded-full bg-[var(--primary-color)]/10 hover:bg-[var(--primary-color)]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
                        >
                          <Plus className="w-4 h-4 text-[var(--primary-color)]" />
                        </button>
                      </div>
                    </div>

                    {/* Infants */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-medium text-gray-900">
                          {currentLang === "en" ? "Infants" : "الرضع"}
                        </div>
                        <div className="text-sm text-gray-600">
                          {currentLang === "en"
                            ? "Under 2 years"
                            : "أقل من سنتين"}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            handlePassengerChange("infants", false)
                          }
                          disabled={searchData.passengers.infants <= 0}
                          className="w-10 h-10 rounded-full bg-[var(--primary-color)]/10 hover:bg-[var(--primary-color)]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
                        >
                          <Minus className="w-4 h-4 text-[var(--primary-color)]" />
                        </button>
                        <span className="w-10 text-center font-medium text-[var(--primary-color)]">
                          {searchData.passengers.infants}
                        </span>
                        <button
                          onClick={() => handlePassengerChange("infants", true)}
                          disabled={searchData.passengers.infants >= 8}
                          className="w-10 h-10 rounded-full bg-[var(--primary-color)]/10 hover:bg-[var(--primary-color)]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
                        >
                          <Plus className="w-4 h-4 text-[var(--primary-color)]" />
                        </button>
                      </div>
                    </div>

                    {/* Done button */}
                    <div className="pt-3 border-t border-gray-100">
                      <button
                        onClick={() => setShowPassengerDropdown(false)}
                        className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg font-medium hover:bg-[var(--primary-color)]/90 transition-colors duration-200"
                      >
                        {currentLang === "en" ? "Done" : "تم"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Departure Date */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline me-2" />
                {currentLang === "en" ? "Departure Date" : "تاريخ المغادرة"}
              </label>
              <input
                type="date"
                value={searchData.departureDate}
                onChange={(e) =>
                  setSearchData((prev) => ({
                    ...prev,
                    departureDate: e.target.value,
                  }))
                }
                min={new Date().toISOString().split("T")[0]}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] transition-all duration-300 bg-white"
              />
            </div>

            {/* Return Date */}
            {searchData.tripType === "round-trip" && (
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline me-2" />
                  {currentLang === "en" ? "Return Date" : "تاريخ العودة"}
                </label>
                <input
                  type="date"
                  value={searchData.returnDate || ""}
                  onChange={(e) =>
                    setSearchData((prev) => ({
                      ...prev,
                      returnDate: e.target.value,
                    }))
                  }
                  min={
                    searchData.departureDate ||
                    new Date().toISOString().split("T")[0]
                  }
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] transition-all duration-300 bg-white"
                />
              </div>
            )}

            {/* Travel Class */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Plane className="w-4 h-4 inline " />
                {currentLang === "en" ? "Travel Class" : "درجة السفر"}
              </label>
              <select
                value={searchData.travelClass}
                onChange={(e) =>
                  setSearchData((prev) => ({
                    ...prev,
                    travelClass: e.target.value as any,
                  }))
                }
                className="w-full p-4 pr-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] transition-all duration-300 bg-white appearance-none"
              >
                {travelClasses.map((cls) => (
                  <option key={cls.value} value={cls.value}>
                    {currentLang === "en" ? cls.labelEn : cls.labelAr}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-14 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>

            {/* Airline Selection */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Plane className="w-4 h-4 inline " />
                {currentLang === "en" ? "Airline" : "شركة الطيران"}
              </label>
              <select
                value={searchData.travelCompany || ""}
                onChange={(e) =>
                  setSearchData((prev) => ({
                    ...prev,
                    travelCompany: e.target.value,
                  }))
                }
                className="w-full p-4 pr-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] transition-all duration-300 bg-white appearance-none"
              >
                {airlines.map((airline) => (
                  <option key={airline.value} value={airline.value}>
                    {currentLang === "en" ? airline.labelEn : airline.labelAr}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-14 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                onClick={handleSearch}
                className="w-full bg-[var(--primary-color)] hover:bg-[var(--primary-color)]/90 text-white px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
              >
                <Search className="w-6 h-6 " />
                {currentLang === "en" ? "Search" : "بحث"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SearchStep;
