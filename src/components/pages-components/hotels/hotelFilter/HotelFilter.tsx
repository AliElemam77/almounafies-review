"use client";

import React from "react";
import { ChevronDown } from "lucide-react"; // ضفنا أيقونة Filter

interface CountryFiltersProps {
  continent: string;
  sort: string;
  order: "asc" | "desc";
  lang: string;
}

export default function CountryFilters({ continent, sort, order, lang }: CountryFiltersProps) {
  return (
    <div className="container w-fit mx-auto flex flex-wrap gap-4 my-8 relative">
      {/* أيقونة الفلتر على اليسار */}
      <form
        method="get"
        className="flex flex-wrap gap-4 relative ml-8" // نعمل margin-left عشان الأيقونة
        id="filterForm"
      >
        {/* Continent Filter */}
        <div className="relative">
          <select
            name="continent"
            defaultValue={continent}
            className="appearance-none ring-2 ring-gray-300 p-2 pr-8 rounded focus:ring-[var(--primary-color)]/80 hover:ring-[var(--primary-color)]/50 outline-none"
            onChange={() =>
              (document.getElementById("filterForm") as HTMLFormElement)?.submit()
            }
          >
            <option value="">{lang === "ar" ? "جميع القارات" : "All Continents"}</option>
            <option value="Africa">{lang === "ar" ? "أفريقيا" : "Africa"}</option>
            <option value="Asia">{lang === "ar" ? "آسيا" : "Asia"}</option>
            <option value="Europe">{lang === "ar" ? "أوروبا" : "Europe"}</option>
            <option value="North America">{lang === "ar" ? "أمريكا الشمالية" : "North America"}</option>
            <option value="South America">{lang === "ar" ? "أمريكا الجنوبية" : "South America"}</option>
            <option value="Oceania">{lang === "ar" ? "أوقيانوسيا" : "Oceania"}</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" size={16} />
        </div>

        {/* Sort Field */}
        <div className="relative">
          <select
            name="sort"
            defaultValue={sort}
            className="appearance-none ring-2 ring-gray-300 p-2 pr-8 rounded focus:ring-[var(--primary-color)]/80 hover:ring-[var(--primary-color)]/50 outline-none"
            onChange={() =>
              (document.getElementById("filterForm") as HTMLFormElement)?.submit()
            }
          >
            <option value="name">{lang === "ar" ? "الاسم (EN)" : "Name (EN)"}</option>
            <option value="nameAr">{lang === "ar" ? "الاسم (AR)" : "Name (AR)"}</option>
            <option value="code">{lang === "ar" ? "الكود" : "Code"}</option>
            <option value="continent">{lang === "ar" ? "القارة" : "Continent"}</option>
            <option value="createdAt">{lang === "ar" ? "تاريخ الإنشاء" : "Created At"}</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" size={16} />
        </div>

        {/* Sort Order */}
        <div className="relative">
          <select
            name="order"
            defaultValue={order}
            className="appearance-none ring-2 ring-gray-300 p-2 pr-8 rounded focus:ring-[var(--primary-color)]/80 hover:ring-[var(--primary-color)]/50 outline-none"
            onChange={() =>
              (document.getElementById("filterForm") as HTMLFormElement)?.submit()
            }
          >
            <option value="asc">{lang === "ar" ? "تصاعدي" : "Ascending"}</option>
            <option value="desc">{lang === "ar" ? "تنازلي" : "Descending"}</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" size={16} />
        </div>
      </form>
    </div>
  );
}
