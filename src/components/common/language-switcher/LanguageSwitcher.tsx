"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  // استخرج اللغة الحالية من الـ path
  const currentLang = pathname.split("/")[1] || "ar";
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "ar", name: "العربية", flag: "🇸🇦" },
    { code: "en", name: "English", flag: "🇺🇸" },
  ];

  const changeLanguage = (lang: string) => {
    const segments = pathname.split("/");
    segments[1] = lang;

    const newPath = segments.join("/") || "/";
    router.push(newPath);

    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left mt-4 md:mt-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 mx-1 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white hover:bg-white/20 transition-all duration-300"
      >
        <span className="text-sm font-medium">
          {languages.find((l) => l.code === currentLang)?.name}
        </span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute start-full mt-2 -top-3.5 md:top-full w-fit bg-white rounded-lg shadow-xl border border-gray-200 z-20 overflow-hidden">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => changeLanguage(language.code)}
                className={`w-full px-4 py-3 ltr:text-left rtl:text-right hover:bg-gray-50 transition-colors duration-200 flex items-center gap-3 ${
                  currentLang === language.code
                    ? "text-gray-700"
                    : "text-gray-700"
                }`}
              >
                <span className="text-lg">{language.flag}</span>
                <span className="font-medium">{language.name}</span>
                {currentLang === language.code && (
                  <svg
                    className="w-4 h-4 ltr:ml-auto rtl:mr-auto"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
