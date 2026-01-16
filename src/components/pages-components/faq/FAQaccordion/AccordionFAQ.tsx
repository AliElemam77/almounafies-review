"use client";
import { FAQ } from "@/types/faqTypes";
import { ChevronDown, HelpCircle } from "lucide-react";
import React, { useState } from "react";

export default function AccordionFAQ({
  lang,
  faq,
}: {
  lang: string;
  faq: FAQ;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full p-2">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
        <button
          onClick={() => setOpen((open) => !open)}
          className={`w-full px-6 py-4 flex items-center justify-between ${open ? "bg-[var(--primary-color)] text-white hover:bg-[var(--primary-color)]/90" : ""} transition-colors`}
        >
          <div className="flex items-center gap-3">
            <HelpCircle
              className={`w-5 h-5 transition-colors`}
            />
            <span className="font-semibold text-xs md:text-base">
              {lang === "en" ? faq.question : faq.questionAr}
            </span>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
        <div
          className={`overflow-hidden transition-all duration-300 ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-6 py-4 pt-2 text-gray-600 text-xs md:text-base">
            {lang === "en" ? faq.answer : faq.answerAr}
          </div>
        </div>
      </div>
    </div>
  );
}
