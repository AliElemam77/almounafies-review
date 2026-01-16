import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translations directly
import arTranslations from "./locales/ar/common.json";
import enTranslations from "./locales/en/common.json";

const resources = {
  ar: {
    translation: arTranslations,
    common: arTranslations,
  },
  en: {
    translation: enTranslations,
    common: enTranslations,
  },
};

// Initialize i18n only if not already initialized
if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "ar",
    fallbackLng: "ar",
    debug: process.env.NODE_ENV !== "production", // Enable debug to see what's happening

    // Namespace configuration
    defaultNS: "translation",
    ns: ["translation", "common"],

    interpolation: {
      escapeValue: false, // React already does escaping
    },

    react: {
      useSuspense: false, // Disable suspense to avoid SSR issues
    },
  });
}

export default i18n;
