import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import "./breadcrumb.css";

interface BreadcrumbItem {
  label: string | undefined;
  labelAr: string | undefined;
  href?: string;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  lang?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  className = "",
  lang,
}) => {
  const currentLang = lang;

  return (
    <nav
      className={`breadcrumb-nav flex items-center  text-sm ${className} ${
        currentLang === "ar" ? "space-x-reverse" : ""
      }`}
      aria-label={
        currentLang === "en" ? "Breadcrumb navigation" : "التنقل المتدرج"
      }
    >
      {/* Home Icon */}
      <div className="breadcrumb-item">
        <Link
          href={`/${currentLang}`}
          className="breadcrumb-home flex items-center text-gray-500 hover:text-[var(--secondary-color)] transition-all duration-300 hover:scale-110 p-2 rounded-full hover:bg-gray-100"
          aria-label={
            currentLang === "en" ? "Go to homepage" : "الذهاب للصفحة الرئيسية"
          }
        >
          <Home className="w-4 h-4" />
        </Link>
      </div>

      {/* Breadcrumb Items */}
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {/* Separator */}
          <div className="breadcrumb-item flex items-center">
            <ChevronRight
              className={`breadcrumb-separator w-4 h-4 text-gray-400  ${
                currentLang === "ar" ? "rotate-180" : ""
              }`}
            />
          </div>

          {/* Breadcrumb Item */}
          <div className="breadcrumb-item">
            {item.href && !item.isActive ? (
              <Link
                href={`/${currentLang}/${item.href}`}
                className="breadcrumb-link text-white hover:text-[var(--primary-color)] transition-all duration-300 font-medium px-3 py-1.5 rounded-lg hover:bg-gray-100 relative group"
              >
                {currentLang === "en" ? item.label : item.labelAr}
              </Link>
            ) : (
              <span
                className={`breadcrumb-active font-semibold px-3 py-1.5 rounded-lg transition-all duration-300 ${
                  item.isActive
                    ? "text-yellow-400"
                    : "text-white hover:text-yellow"
                }`}
                aria-current={item.isActive ? "page" : undefined}
              >
                {currentLang === "en" ? item.label : item.labelAr}
              </span>
            )}
          </div>
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
