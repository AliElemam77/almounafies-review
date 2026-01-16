import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  MessageCircle,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Users,
  Plane,
  Clock,
  Home,
} from "lucide-react";
import Link from "next/link";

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

interface ConfirmationStepProps {
  currentLang: string;
  searchData: FlightSearchData;
  contactInfo: ContactInfo;
}

const ConfirmationStep: React.FC<ConfirmationStepProps> = ({
  currentLang,
  searchData,
  contactInfo,
}) => {
  const getTravelClassDisplay = (travelClass: string) => {
    const classNames = {
      economy: { en: "Economy", ar: "الدرجة الاقتصادية" },
      "premium-economy": {
        en: "Premium Economy",
        ar: "الدرجة الاقتصادية المميزة",
      },
      business: { en: "Business", ar: "درجة رجال الأعمال" },
      first: { en: "First Class", ar: "الدرجة الأولى" },
    };
    return (
      classNames[travelClass as keyof typeof classNames][
      currentLang as "en" | "ar"
      ] || travelClass
    );
  };

  const getPassengerSummary = () => {
    const { adults, children, infants } = searchData.passengers;
    if (currentLang === "ar") {
      let summary = `${adults} بالغ`;
      if (children > 0) summary += `, ${children} طفل`;
      if (infants > 0) summary += `, ${infants} رضيع`;
      return summary;
    } else {
      let summary = `${adults} Adult${adults > 1 ? "s" : ""}`;
      if (children > 0)
        summary += `, ${children} Child${children > 1 ? "ren" : ""}`;
      if (infants > 0)
        summary += `, ${infants} Infant${infants > 1 ? "s" : ""}`;
      return summary;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      {/* Success Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-12 h-12 text-green-600" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl font-bold text-gray-900 mb-4"
        >
          {currentLang === "en"
            ? "Booking Request Submitted!"
            : "تم إرسال طلب الحجز!"}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-xl text-gray-600"
        >
          {currentLang === "en"
            ? "Thank you for choosing us. We will contact you shortly with flight options and pricing."
            : "شكراً لاختيارك لنا. سنتواصل معك قريباً مع خيارات الرحلات والأسعار."}
        </motion.p>
      </div>

      {/* Booking Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8 border border-white/20"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <Plane className="w-6 h-6 text-[var(--primary-color)]" />
          {currentLang === "en" ? "Booking Summary" : "ملخص الحجز"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Flight Details */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
              {currentLang === "en" ? "Flight Details" : "تفاصيل الرحلة"}
            </h4>

            {/* Route */}
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-[var(--primary-color)] mt-1" />
              <div>
                <div className="font-semibold text-gray-900">
                  {currentLang === "en" ? "Route" : "المسار"}
                </div>
                <div className="text-gray-600">
                  {currentLang === "en"
                    ? `${searchData.origin.city} (${searchData.origin.airportCode}) → ${searchData.destination.city} (${searchData.destination.airportCode})`
                    : `${searchData.origin.cityAr} (${searchData.origin.airportCode}) ← ${searchData.destination.cityAr} (${searchData.destination.airportCode})`}
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="flex items-start gap-4">
              <Calendar className="w-5 h-5 text-[var(--primary-color)] mt-1" />
              <div>
                <div className="font-semibold text-gray-900">
                  {currentLang === "en" ? "Travel Dates" : "تواريخ السفر"}
                </div>
                <div className="text-gray-600">
                  <div>
                    {currentLang === "en" ? "Departure" : "المغادرة"}:{" "}
                    {searchData.departureDate}
                  </div>
                  {searchData.returnDate && (
                    <div>
                      {currentLang === "en" ? "Return" : "العودة"}:{" "}
                      {searchData.returnDate}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Passengers */}
            <div className="flex items-start gap-4">
              <Users className="w-5 h-5 text-[var(--primary-color)] mt-1" />
              <div>
                <div className="font-semibold text-gray-900">
                  {currentLang === "en" ? "Passengers" : "المسافرون"}
                </div>
                <div className="text-gray-600">{getPassengerSummary()}</div>
                <div className="text-sm text-gray-500">
                  {getTravelClassDisplay(searchData.travelClass)}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
              {currentLang === "en" ? "Contact Information" : "معلومات الاتصال"}
            </h4>

            {/* Email */}
            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-[var(--primary-color)] mt-1" />
              <div>
                <div className="font-semibold text-gray-900">
                  {currentLang === "en" ? "Email" : "البريد الإلكتروني"}
                </div>
                <div className="text-gray-600">{contactInfo.email}</div>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-[var(--primary-color)] mt-1" />
              <div>
                <div className="font-semibold text-gray-900">
                  {currentLang === "en" ? "Phone" : "الهاتف"}
                </div>
                <div className="text-gray-600">
                  {contactInfo.countryCode} {contactInfo.phone}
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            {contactInfo.whatsapp && (
              <div className="flex items-start gap-4">
                <MessageCircle className="w-5 h-5 text-green-600 mt-1" />
                <div>
                  <div className="font-semibold text-gray-900">
                    {currentLang === "en" ? "WhatsApp" : "الواتساب"}
                  </div>
                  <div className="text-gray-600">{contactInfo.whatsapp}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="bg-[var(--primary-color)] rounded-3xl p-8 text-white mb-8"
      >
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <Clock className="w-6 h-6" />
          {currentLang === "en"
            ? "What Happens Next?"
            : "ما الذي سيحدث بعد ذلك؟"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold">1</span>
            </div>
            <h4 className="font-semibold mb-2">
              {currentLang === "en" ? "Review & Search" : "المراجعة والبحث"}
            </h4>
            <p className="text-white/90 text-sm">
              {currentLang === "en"
                ? "Our team will search for the best flight options matching your requirements."
                : "سيقوم فريقنا بالبحث عن أفضل خيارات الطيران التي تناسب متطلباتك."}
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold">2</span>
            </div>
            <h4 className="font-semibold mb-2">
              {currentLang === "en" ? "Contact & Quote" : "التواصل والعرض"}
            </h4>
            <p className="text-white/90 text-sm">
              {currentLang === "en"
                ? "We will contact you within 2-4 hours with available options and pricing."
                : "سنتواصل معك خلال 2-4 ساعات مع الخيارات المتاحة والأسعار."}
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold">3</span>
            </div>
            <h4 className="font-semibold mb-2">
              {currentLang === "en" ? "Book & Confirm" : "الحجز والتأكيد"}
            </h4>
            <p className="text-white/90 text-sm">
              {currentLang === "en"
                ? "Choose your preferred option and we will handle the booking process for you."
                : "اختر الخيار المفضل لديك وسنتولى عملية الحجز نيابة عنك."}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Link
          href="/"
          className="bg-white text-[var(--primary-color)] border-2 border-[var(--primary-color)] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[var(--primary-color)] hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
        >
          <Home className="w-6 h-6" />
          {currentLang === "en" ? "Back to Home" : "العودة للرئيسية"}
        </Link>

        <button
          onClick={() => window.location.reload()}
          className="bg-[var(--secondary-color)] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
        >
          <Plane className="w-6 h-6" />
          {currentLang === "en" ? "Book Another Flight" : "حجز رحلة أخرى"}
        </button>
      </motion.div>

      {/* Contact Support */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="text-center mt-12 p-6 bg-gray-50 rounded-2xl"
      >
        <span className="font-semibold text-gray-900 mb-2">
          {currentLang === "en" ? "Need Help?" : "تحتاج مساعدة؟"}
        </span>
        <p className="text-gray-600 mb-4">
          {currentLang === "en"
            ? "Our customer support team is available 24/7 to assist you."
            : "فريق خدمة العملاء متاح على مدار الساعة لمساعدتك."}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+201234567890"
            className="flex items-center justify-center gap-2 text-[var(--primary-color)] hover:text-[var(--secondary-color)] transition-colors duration-300"
          >
            <Phone className="w-5 h-5" />
            +20 123 456 7890
          </a>
          <a
            href="https://wa.me/201234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-green-600 hover:text-green-700 transition-colors duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            {currentLang === "en" ? "WhatsApp Support" : "دعم الواتساب"}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ConfirmationStep;
