import React from "react";
import { motion } from "framer-motion";
import { 
  MessageCircle, 
  Send, 
  Mail, 
  Phone, 
  User,
  Plane,
  Calendar,
  Users,
  MapPin
} from "lucide-react";

interface FlightSearchData {
  tripType: 'one-way' | 'round-trip';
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
  travelClass: 'economy' | 'premium-economy' | 'business' | 'first';
}

interface ContactInfo {
  email: string;
  phone: string;
  countryCode: string;
  whatsapp?: string;
}

interface ContactStepProps {
  contactInfo: ContactInfo;
  setContactInfo: React.Dispatch<React.SetStateAction<ContactInfo>>;
  bookingMethod: 'whatsapp' | 'form';
  setBookingMethod: React.Dispatch<React.SetStateAction<'whatsapp' | 'form'>>;
  handleBookingSubmit: () => void;
  isLoading: boolean;
  currentLang: string;
  searchData: FlightSearchData;
}

const ContactStep: React.FC<ContactStepProps> = ({
  contactInfo,
  setContactInfo,
  bookingMethod,
  setBookingMethod,
  handleBookingSubmit,
  isLoading,
  currentLang,
  searchData
}) => {
  const getTravelClassDisplay = (travelClass: string) => {
    const classNames = {
      'economy': { en: 'Economy', ar: 'الدرجة الاقتصادية' },
      'premium-economy': { en: 'Premium Economy', ar: 'الدرجة الاقتصادية المميزة' },
      'business': { en: 'Business', ar: 'درجة رجال الأعمال' },
      'first': { en: 'First Class', ar: 'الدرجة الأولى' }
    };
    return classNames[travelClass as keyof typeof classNames][currentLang as 'en' | 'ar'] || travelClass;
  };

  const getPassengerSummary = () => {
    const { adults, children, infants } = searchData.passengers;
    if (currentLang === 'ar') {
      let summary = `${adults} بالغ`;
      if (children > 0) summary += `, ${children} طفل`;
      if (infants > 0) summary += `, ${infants} رضيع`;
      return summary;
    } else {
      let summary = `${adults} Adult${adults > 1 ? 's' : ''}`;
      if (children > 0) summary += `, ${children} Child${children > 1 ? 'ren' : ''}`;
      if (infants > 0) summary += `, ${infants} Infant${infants > 1 ? 's' : ''}`;
      return summary;
    }
  };

  const countryCodes = [
    { code: '+20', country: 'Egypt', countryAr: 'مصر' },
    { code: '+971', country: 'UAE', countryAr: 'الإمارات' },
    { code: '+966', country: 'Saudi Arabia', countryAr: 'السعودية' },
    { code: '+1', country: 'USA', countryAr: 'أمريكا' },
    { code: '+44', country: 'UK', countryAr: 'بريطانيا' },
    { code: '+33', country: 'France', countryAr: 'فرنسا' },
    { code: '+49', country: 'Germany', countryAr: 'ألمانيا' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Flight Summary */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Plane className="w-6 h-6 text-[var(--primary-color)]" />
            {currentLang === 'en' ? 'Flight Summary' : 'ملخص الرحلة'}
          </h3>
          
          <div className="space-y-6">
            {/* Route */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <MapPin className="w-5 h-5 text-[var(--primary-color)]" />
              <div className="flex-1">
                <div className="font-semibold text-lg">
                  {currentLang === 'en' 
                    ? `${searchData.origin.city} → ${searchData.destination.city}`
                    : `${searchData.origin.cityAr} ← ${searchData.destination.cityAr}`
                  }
                </div>
                <div className="text-sm text-gray-600">
                  {searchData.origin.airportCode} → {searchData.destination.airportCode}
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <Calendar className="w-5 h-5 text-[var(--primary-color)]" />
              <div className="flex-1">
                <div className="font-semibold">
                  {currentLang === 'en' ? 'Departure' : 'المغادرة'}: {searchData.departureDate}
                </div>
                {searchData.returnDate && (
                  <div className="font-semibold">
                    {currentLang === 'en' ? 'Return' : 'العودة'}: {searchData.returnDate}
                  </div>
                )}
              </div>
            </div>

            {/* Passengers */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <Users className="w-5 h-5 text-[var(--primary-color)]" />
              <div className="flex-1">
                <div className="font-semibold">{getPassengerSummary()}</div>
                <div className="text-sm text-gray-600">
                  {getTravelClassDisplay(searchData.travelClass)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <User className="w-6 h-6 text-[var(--primary-color)]" />
            {currentLang === 'en' ? 'Contact Information' : 'معلومات الاتصال'}
          </h3>

          {/* Booking Method Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {currentLang === 'en' ? 'Booking Method' : 'طريقة الحجز'}
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setBookingMethod('whatsapp')}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  bookingMethod === 'whatsapp'
                    ? 'border-[var(--primary-color)] bg-[var(--primary-color)]/10'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <MessageCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="font-semibold">
                  {currentLang === 'en' ? 'WhatsApp' : 'واتساب'}
                </div>
                <div className="text-sm text-gray-600">
                  {currentLang === 'en' ? 'Quick & Easy' : 'سريع وسهل'}
                </div>
              </button>

              <button
                onClick={() => setBookingMethod('form')}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  bookingMethod === 'form'
                    ? 'border-[var(--primary-color)] bg-[var(--primary-color)]/10'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Send className="w-8 h-8 mx-auto mb-2 text-[var(--primary-color)]" />
                <div className="font-semibold">
                  {currentLang === 'en' ? 'Online Form' : 'نموذج إلكتروني'}
                </div>
                <div className="text-sm text-gray-600">
                  {currentLang === 'en' ? 'Detailed Request' : 'طلب مفصل'}
                </div>
              </button>
            </div>
          </div>

          {/* Contact Form Fields */}
          <div className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="w-4 h-4 inline mr-1" />
                {currentLang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}
              </label>
              <input
                type="email"
                value={contactInfo.email}
                onChange={(e) => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
                placeholder={currentLang === 'en' ? 'your@email.com' : 'البريد الإلكتروني'}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="w-4 h-4 inline mr-1" />
                {currentLang === 'en' ? 'Phone Number' : 'رقم الهاتف'}
              </label>
              <div className="flex gap-2">
                <select
                  value={contactInfo.countryCode}
                  onChange={(e) => setContactInfo(prev => ({ ...prev, countryCode: e.target.value }))}
                  className="w-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                >
                  {countryCodes.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.code} ({currentLang === 'en' ? country.country : country.countryAr})
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={contactInfo.phone}
                  onChange={(e) => setContactInfo(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder={currentLang === 'en' ? 'Phone number' : 'رقم الهاتف'}
                  className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* WhatsApp (optional) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MessageCircle className="w-4 h-4 inline mr-1" />
                {currentLang === 'en' ? 'WhatsApp Number (Optional)' : 'رقم الواتساب (اختياري)'}
              </label>
              <input
                type="tel"
                value={contactInfo.whatsapp || ''}
                onChange={(e) => setContactInfo(prev => ({ ...prev, whatsapp: e.target.value }))}
                placeholder={currentLang === 'en' ? 'WhatsApp number if different' : 'رقم الواتساب إذا كان مختلف'}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 space-y-4">
            <button
              onClick={handleBookingSubmit}
              disabled={isLoading || !contactInfo.email || !contactInfo.phone}
              className="w-full bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  {currentLang === 'en' ? 'Processing...' : 'جاري المعالجة...'}
                </>
              ) : (
                <>
                  {bookingMethod === 'whatsapp' ? (
                    <MessageCircle className="w-6 h-6" />
                  ) : (
                    <Send className="w-6 h-6" />
                  )}
                  {bookingMethod === 'whatsapp'
                    ? (currentLang === 'en' ? 'Continue with WhatsApp' : 'متابعة عبر الواتساب')
                    : (currentLang === 'en' ? 'Submit Booking Request' : 'إرسال طلب الحجز')
                  }
                </>
              )}
            </button>

            <div className="text-center text-sm text-gray-600">
              {currentLang === 'en' 
                ? 'By proceeding, you agree to our terms and conditions'
                : 'بالمتابعة، فإنك توافق على الشروط والأحكام'
              }
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactStep;
