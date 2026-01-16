"use client";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import CommonHeader from "@/components/common/header/CommonHeader";
import { AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import SearchStep from "../searchStep/SearchStep";
import ContactStep from "../contactStep/ContactStep";
import ConfirmationStep from "../confirmationStep/ConfirmationSteps";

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
}

interface ContactInfo {
  email: string;
  phone: string;
  countryCode: string;
  whatsapp?: string;
}

interface headerData {
  header_Title: string;
  header_TitleAr: string;
  header_Description: string;
  header_DescriptionAr: string;
}

interface heroData {
  hero_Title: string;
  hero_TitleAr: string;
  hero_Description: string;
  hero_DescriptionAr: string;
  hero_ButtonText: string;
  hero_ButtonTextAr: string;
  hero_MobileTitle: string;
  hero_MobileTitleAr: string;
  hero_MobileSubtitle: string;
  hero_MobileSubtitleAr: string;
}
// Messages for hero section
const messages = [
  {
    id: "flights",
    textAr: "احجز رحلتك",
    textEn: "Book Your Flight",
    route: "/trips",
    sectionId: "flights",
  },
];

// Popular destinations data
const popularDestinations = [
  {
    city: "Cairo",
    cityAr: "القاهرة",
    airport: "Cairo International Airport",
    airportCode: "CAI",
  },
  {
    city: "Dubai",
    cityAr: "دبي",
    airport: "Dubai International Airport",
    airportCode: "DXB",
  },
  {
    city: "London",
    cityAr: "لندن",
    airport: "Heathrow Airport",
    airportCode: "LHR",
  },
  {
    city: "Paris",
    cityAr: "باريس",
    airport: "Charles de Gaulle Airport",
    airportCode: "CDG",
  },
  {
    city: "New York",
    cityAr: "نيويورك",
    airport: "John F. Kennedy Airport",
    airportCode: "JFK",
  },
  {
    city: "Istanbul",
    cityAr: "اسطنبول",
    airport: "Istanbul Airport",
    airportCode: "IST",
  },
];

export default function TripsMainPage({
  currentLang,
  headerData,
  heroData,
}: {
  currentLang: string;
  headerData: headerData;
  heroData: heroData;
}) {
  const [step, setStep] = useState<"search" | "contact" | "confirmation">(
    "search"
  );
  const [searchData, setSearchData] = useState<FlightSearchData>({
    tripType: "round-trip",
    origin: { city: "", cityAr: "", airport: "", airportCode: "" },
    destination: { city: "", cityAr: "", airport: "", airportCode: "" },
    departureDate: "",
    returnDate: "",
    passengers: { adults: 1, children: 0, infants: 0 },
    travelClass: "economy",
  });

  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    email: "",
    phone: "",
    countryCode: "+20",
    whatsapp: "",
  });

  const [bookingMethod, setBookingMethod] = useState<"whatsapp" | "form">(
    "form"
  );
  const [isLoading, setIsLoading] = useState(false);

  // Handle destination selection
  const handleDestinationSelect = (
    destination: (typeof popularDestinations)[0],
    type: "origin" | "destination"
  ) => {
    setSearchData((prev) => ({
      ...prev,
      [type]: destination,
    }));
  };

  // Handle passenger count change
  const handlePassengerChange = (
    type: "adults" | "children" | "infants",
    increment: boolean
  ) => {
    setSearchData((prev) => ({
      ...prev,
      passengers: {
        ...prev.passengers,
        [type]: Math.max(0, prev.passengers[type] + (increment ? 1 : -1)),
      },
    }));
  };

  // Swap origin and destination
  const swapDestinations = () => {
    setSearchData((prev) => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }));
  };

  // Handle search submission
  const handleSearch = () => {
    if (
      !searchData.origin.city ||
      !searchData.destination.city ||
      !searchData.departureDate
    ) {
      alert(
        currentLang === "en"
          ? "Please fill all required fields"
          : "يرجى ملء جميع الحقول المطلوبة"
      );
      return;
    }
    setStep("contact");
  };

  // Handle booking submission
  const handleBookingSubmit = async () => {
    setIsLoading(true);

    try {
      if (bookingMethod === "whatsapp") {
        // Generate WhatsApp message
        const message = generateWhatsAppMessage();
        const whatsappUrl = `https://wa.me/201234567890?text=${encodeURIComponent(
          message
        )}`;
        window.open(whatsappUrl, "_blank");
        setStep("confirmation");
      } else {
        // Submit to backend
        const bookingData = {
          ...searchData,
          contactInfo,
          bookingMethod,
        };

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/flight-bookings`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(bookingData),
          }
        );

        if (response.ok) {
          setStep("confirmation");
        } else {
          throw new Error("Booking failed");
        }
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert(
        currentLang === "en"
          ? "Booking failed. Please try again."
          : "فشل في الحجز. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Generate WhatsApp message
  const generateWhatsAppMessage = () => {
    const {
      origin,
      destination,
      departureDate,
      returnDate,
      passengers,
      travelClass,
    } = searchData;
    const totalPassengers =
      passengers.adults + passengers.children + passengers.infants;

    return currentLang === "en"
      ? `Flight Booking Request:
🛫 From: ${origin.city} (${origin.airportCode})
🛬 To: ${destination.city} (${destination.airportCode})
📅 Departure: ${departureDate}
${returnDate ? `🔄 Return: ${returnDate}` : ""}
👥 Passengers: ${totalPassengers} (${passengers.adults} Adults, ${
          passengers.children
        } Children, ${passengers.infants} Infants)
💺 Class: ${travelClass}
📧 Email: ${contactInfo.email}
📱 Phone: ${contactInfo.countryCode}${contactInfo.phone}`
      : `طلب حجز طيران:
🛫 من: ${origin.cityAr} (${origin.airportCode})
🛬 إلى: ${destination.cityAr} (${destination.airportCode})
📅 المغادرة: ${departureDate}
${returnDate ? `🔄 العودة: ${returnDate}` : ""}
👥 المسافرون: ${totalPassengers} (${passengers.adults} بالغ، ${
          passengers.children
        } طفل، ${passengers.infants} رضيع)
💺 الدرجة: ${travelClass}
📧 البريد: ${contactInfo.email}
📱 الهاتف: ${contactInfo.countryCode}${contactInfo.phone}`;
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="breadcrumb-container">
        <div className="container mx-auto ">
          <Breadcrumb
            lang={currentLang}
            items={[
              {
                label: "Flight Booking",
                labelAr: "حجز الطيران",
                isActive: true,
              },
            ]}
          />
        </div>
      </div>
      {/* Hero Section */}
      <CustomHeroSection
        lang={currentLang}
        isShowButton={false}
        textButtonEn={heroData?.hero_ButtonText}
        textButtonAr={heroData?.hero_ButtonTextAr}
        messages={messages}
        titleEn={heroData?.hero_Title}
        titleAr={heroData?.hero_TitleAr}
        descriptionEN={heroData?.hero_Description}
        descriptionAr={heroData?.hero_DescriptionAr}
      />
      {/* Main Content */}
      <div id="flights" className="min-h-screen  py-12 relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-32 h-32 border border-blue-300 rounded-full animate-pulse"></div>
          <div className="absolute bottom-32 right-32 w-24 h-24 border border-purple-300 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-indigo-300 rounded-full animate-pulse delay-500"></div>
          <div className="absolute bottom-1/4 right-1/2 w-20 h-20 border border-blue-400 rounded-full animate-pulse delay-1500"></div>
        </div>

        <div className="container mx-auto px-4 md:px-0 relative z-10">
          <div>
            <CommonHeader
              lang={currentLang}
              titleEn={headerData?.header_Title}
              titleAr={headerData?.header_TitleAr}
              descriptionEN={headerData?.header_Description}
              descriptionAr={headerData?.header_DescriptionAr}
            />
          </div>
          <AnimatePresence mode="wait">
            {step === "search" && (
              <SearchStep
                searchData={searchData}
                setSearchData={setSearchData}
                popularDestinations={popularDestinations}
                handleDestinationSelect={handleDestinationSelect}
                handlePassengerChange={handlePassengerChange}
                swapDestinations={swapDestinations}
                handleSearch={handleSearch}
                currentLang={currentLang}
              />
            )}

            {step === "contact" && (
              <ContactStep
                contactInfo={contactInfo}
                setContactInfo={setContactInfo}
                bookingMethod={bookingMethod}
                setBookingMethod={setBookingMethod}
                handleBookingSubmit={handleBookingSubmit}
                isLoading={isLoading}
                currentLang={currentLang}
                searchData={searchData}
              />
            )}

            {step === "confirmation" && (
              <ConfirmationStep
                currentLang={currentLang}
                searchData={searchData}
                contactInfo={contactInfo}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
