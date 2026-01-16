"use client";
import { phoneNumber } from "@/helpers/globalData/getGlobalData";
import React from "react";

interface PackageSidebarProps {
  currentLang: string;
  pkgName: string;
  pkgNameAr: string;
}

export default function PackageSidebar({
  currentLang,
  pkgName,
  pkgNameAr,
}: PackageSidebarProps) {
  return (
    <div className="xl:col-span-1">
      <div className="sticky top-8 flex-col justify-center items-center">
        {/* WhatsApp Contact Card */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              {currentLang === "en" ? "Book Your Trip" : "هل تريد حجز رحلتك؟"}
            </h3>
            <p className="text-sm text-gray-600">
              {currentLang === "en"
                ? "contact us to book your trip"
                : "تواصل معنا لحجز رحلتك الآن !"}
            </p>
          </div>

          {/* Contact Button */}
          <a
            href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
              currentLang === "en"
                ? `I want to know the package details ${pkgName}`
                : `أريد معرفة تفاصيل الباقة ${pkgNameAr}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
            </svg>
            <span>
              {currentLang === "en" ? "Chat on WhatsApp" : "تحدث عبر الواتساب"}
            </span>
          </a>

          {/* Additional Info */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>
                {currentLang === "en"
                  ? "Usually replies instantly"
                  : "عادة ما يرد فورًا"}
              </span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-6">
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[var(--primary-color)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[var(--primary-color)] mb-2">
                {currentLang === "en" ? "Send Message" : "إرسال رسالة"}
              </h3>
              <p className="text-sm text-[var(--primary-color)]/80">
                {currentLang === "en"
                  ? "Get in touch with us via email"
                  : "تواصل معنا عبر البريد الإلكتروني"}
              </p>
            </div>

            {/* Form */}
            <form className="space-y-4">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {currentLang === "en" ? "Full Name" : "الاسم الكامل"}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary-color)] focus:border-transparent transition-all duration-300"
                  placeholder={
                    currentLang === "en" ? "Enter your name" : "أدخل اسمك"
                  }
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {currentLang === "en" ? "Phone Number" : "رقم الهاتف"}
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary-color)] focus:border-transparent transition-all duration-300"
                  placeholder={
                    currentLang === "en" ? "Enter your phone" : "أدخل رقم هاتفك"
                  }
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {currentLang === "en" ? "Message" : "الرسالة"}
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary-color)] focus:border-transparent transition-all duration-300 resize-none"
                  placeholder={
                    currentLang === "en"
                      ? "Write your message..."
                      : "اكتب رسالتك..."
                  }
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={() => {
                  const name =
                    (
                      document.querySelector(
                        'input[type="text"]'
                      ) as HTMLInputElement
                    )?.value || "";
                  const phone =
                    (
                      document.querySelector(
                        'input[type="tel"]'
                      ) as HTMLInputElement
                    )?.value || "";
                  const message =
                    (document.querySelector("textarea") as HTMLTextAreaElement)
                      ?.value || "";

                  const subject =
                    currentLang === "en"
                      ? "Contact Form Submission"
                      : "رسالة من نموذج التواصل";
                  const body =
                    currentLang === "en"
                      ? `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`
                      : `الاسم: ${name}\nرقم الهاتف: ${phone}\nالرسالة: ${message}`;

                  window.location.href = `mailto:info@almonafes.com?subject=${encodeURIComponent(
                    subject
                  )}&body=${encodeURIComponent(body)}`;
                }}
                className="w-full bg-[var(--primary-color)] hover:bg-[var(--primary-color)]/80 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>
                  {currentLang === "en" ? "Send Email" : "إرسال بريد إلكتروني"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
