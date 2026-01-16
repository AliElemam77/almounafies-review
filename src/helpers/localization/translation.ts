import ar from "@/app/i18n/locales/ar/common.json";
import en from "@/app/i18n/locales/en/common.json";

const translations: Record<"ar" | "en", Record<string, string>> = {
  ar,
  en,
};

export function getLangFromPath(pathname: string): "ar" | "en" {
  const lang = pathname.split("/")[1];
  return lang === "ar" ? "ar" : "en";
}

export function t(key: string, lang: string): string {
  return translations[lang as "ar" | "en"]?.[key] ?? key;
}