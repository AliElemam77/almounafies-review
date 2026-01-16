"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import {
  Home,
  PlaneTakeoff,
  Hotel,
  Menu,
  X,
  Info,
  Handshake,
} from "lucide-react";
import LanguageSwitcher from "@/components/common/language-switcher/LanguageSwitcher";
import { t } from "@/helpers/localization/translation";
import Image from "next/image";

function Links({
  position,
  lang,
}: {
  position?: "before" | "after" | "mobile" | "desktop" | "ipad";
  lang: string;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const isRTL = lang == "ar";

  const allLinks = [
    { href: `/${lang}/`, label: t("home", lang), icon: <Home size={20} /> },
    {
      href: `/${lang}/packages`,
      label: t("packages", lang),
      icon: (
        <Image
          src="/assets/Packages.svg"
          alt="packages"
          width={20}
          height={20}
        />
      ),
    },
    {
      href: `/${lang}/trips`,
      label: t("trips", lang),
      icon: <PlaneTakeoff size={20} />,
    },
    {
      href: `/${lang}/hotels`,
      label: t("hotels", lang),
      icon: <Hotel size={20} />,
    },
    {
      href: `/${lang}/services`,
      label: t("services", lang),
      icon: <Handshake size={20} />,
    },
    {
      href: `/${lang}/travel-guide`,
      label: t("countries", lang),
      icon: (
        <Image
          src="/assets/Tour Guide.svg"
          alt="packages"
          width={20}
          height={20}
        />
      ),
    },
    {
      href: `/${lang}/cities`,
      label: t("cities", lang),
      icon: (
        <Image src="/assets/Cities.svg" alt="packages" width={20} height={20} />
      ),
    },
    {
      href: `/${lang}/city-tours`,
      label: t("city_tours", lang),
      icon: (
        <Image src="/assets/Tours.svg" alt="Tours" width={20} height={20} />
      ),
    },
    {
      href: `/${lang}/about`,
      label: t("about_us", lang),
      icon: <Info size={20} />,
    },
  ];

  const beforeLogoLinks = allLinks.slice(0, 3);
  const afterLogoLinks = allLinks.slice(3, 6);
  const moreLinks = allLinks.slice(6);

  const mainLinks = allLinks.slice(0, 4);

  if (position === "desktop") {
    return (
      <ul className="flex items-center ltr:justify-end rtl:justify-start gap-x-2">
        {allLinks.map((link, index) => {
          const isActive =
            link.href === `/${lang}/`
              ? pathname === `/${lang}` || pathname === `/${lang}/`
              : pathname.startsWith(link.href);
          return (
            <li key={`desktop-${link.href}-${index}`}>
              <Link
                href={link.href}
                className={`group relative font-medium text-sm md:text-base whitespace-nowrap px-2 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 hover:backdrop-blur-sm hover:shadow-lg hover:scale-105 flex items-center gap-2 md:gap-3 ${isActive
                    ? "text-[#fec40e] bg-white/10 shadow-lg scale-105"
                    : "text-white"
                  }`}
              >
                {/* <span className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? 'scale-110' : ''}`}>
                  {link.icon}
                </span> */}
                <span className="relative">
                  {link.label}
                  <span
                    className={`absolute -bottom-1 ltr:left-0 rtl:right-0 h-0.5 bg-[#fec40e] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  ></span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  // iPad layout - horizontal navigation below header
  if (position === "ipad") {
    return (
      <div className="bg-[#102e4f] border-t border-gray-600/30">
        <div className="container mx-auto px-4">
          <ul className="flex items-center justify-center gap-x-1 py-2 overflow-x-auto">
            {allLinks.map((link, index) => {
              const isActive =
                link.href === `/${lang}/`
                  ? pathname === `/${lang}` || pathname === `/${lang}/`
                  : pathname.startsWith(link.href);
              return (
                <li
                  key={`ipad-${link.href}-${index}`}
                  className="flex-shrink-0"
                >
                  <Link
                    href={link.href}
                    className={`group flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 hover:shadow-md text-sm font-medium ${isActive
                        ? "text-[#fec40e] bg-white/10 shadow-md"
                        : "text-white"
                      }`}
                  >
                    <span
                      className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-[#fec40e] scale-110" : ""
                        }`}
                    >
                      {link.icon}
                    </span>
                    <span className="whitespace-nowrap">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  if (position === "before") {
    return (
      <ul className="flex items-center justify-evenly gap-x-4 w-full">
        {beforeLogoLinks.map((link, index) => {
          const isActive =
            link.href === `/${lang}/`
              ? pathname === `/${lang}` || pathname === `/${lang}/`
              : pathname.startsWith(link.href);
          return (
            <li key={`before-${link.href}-${index}`} className="flex-1">
              <Link
                href={link.href}
                className={`group relative font-medium px-3 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 hover:backdrop-blur-sm hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 w-full text-center ${isActive
                    ? "text-[#fec40e] bg-white/10 shadow-lg scale-105"
                    : "text-white"
                  }`}
              >
                <span
                  className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? "scale-110" : ""
                    }`}
                >
                  {/* {link.icon} */}
                </span>
                <span className="relative">
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[#fec40e] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  ></span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  if (position === "after") {
    return (
      <ul className="flex items-center justify-evenly gap-x-4 w-full">
        {afterLogoLinks.map((link, index) => {
          const isActive =
            link.href === `/${lang}/`
              ? pathname === `/${lang}` || pathname === `/${lang}/`
              : pathname.startsWith(link.href);
          return (
            <li key={`after-${link.href}-${index}`} className="flex-1">
              <Link
                href={link.href}
                className={`group relative font-medium px-3 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 hover:backdrop-blur-sm hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 w-full text-center ${isActive
                    ? "text-[#fec40e] bg-white/10 shadow-lg scale-105"
                    : "text-white"
                  }`}
              >
                <span
                  className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? "scale-110" : ""
                    }`}
                >
                  {/* {link.icon} */}
                </span>
                <span className="relative">
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[#fec40e] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  ></span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  // Default mobile layout
  return (
    <>
      {/* Bottom Navigation للموبايل والآيباد */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black via-gray-900 to-gray-800 text-white border-t border-gray-600/50 backdrop-blur-lg py-3 px-4 flex justify-around lg:hidden z-50 shadow-2xl">
        {mainLinks.map((link, index) => {
          const isActive =
            link.href === `/${lang}/`
              ? pathname === `/${lang}` || pathname === `/${lang}/`
              : pathname.startsWith(link.href);
          return (
            <Link
              key={`mobile-${link.label}-${index}`}
              href={link.href}
              className={`group flex flex-col items-center text-xs font-medium transition-all duration-300 hover:scale-110 active:scale-95 px-2 py-1 rounded-lg hover:bg-white/10 ${isActive ? "scale-110 bg-white/10" : ""
                }`}
            >
              <div
                className={`p-2 rounded-full transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-blue-500/20 group-hover:to-purple-500/20 group-hover:shadow-lg ${isActive ? "bg-[#fec40e]/20 shadow-lg" : ""
                  }`}
              >
                <span
                  className={`transition-transform duration-300 group-hover:scale-110 block ${isActive ? "text-[#fec40e] scale-110" : ""
                    }`}
                >
                  {link.icon}
                </span>
              </div>
              <span
                className={`mt-1 transition-colors duration-300 group-hover:text-blue-300 ${isActive ? "text-[#fec40e]" : ""
                  }`}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label={t("more", lang)}
          className="group flex flex-col items-center text-xs font-medium transition-all duration-300 hover:scale-110 active:scale-95 px-2 py-1 rounded-lg hover:bg-white/10"
        >
          <div className="p-2 rounded-full transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-orange-500/20 group-hover:to-red-500/20 group-hover:shadow-lg">
            <Menu
              size={20}
              className="transition-transform duration-300 group-hover:rotate-180"
            />
          </div>
          <span className="mt-1 transition-colors duration-300 group-hover:text-orange-300">
            {t("more", lang)}
          </span>
        </button>
      </div>

      {/* Drawer جانبي في الموبايل والآيباد */}
      <div
        className={`fixed top-0 ${isRTL ? "right-0 border-l" : "left-0 border-r"
          } h-full w-72 bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white p-6 transition-all duration-500 ease-out z-50 lg:hidden shadow-2xl border-gray-700/50 backdrop-blur-xl ${drawerOpen
            ? "translate-x-0 opacity-100"
            : isRTL
              ? "translate-x-full opacity-0"
              : "-translate-x-full opacity-0"
          }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-700/50">
          <p className="text-xl font-bold text-white bg-clip-text">
            {isRTL ? "المزيد" : "More"}
          </p>
          <button
            onClick={() => setDrawerOpen(false)}
            aria-label={isRTL ? "إغلاق القائمة" : "Close menu"}
            className="p-2 rounded-full hover:bg-white/10 transition-all duration-300 hover:rotate-90 hover:scale-110 active:scale-95"
          >
            <X
              size={24}
              className="text-gray-300 hover:text-white transition-colors duration-300"
            />
          </button>
        </div>
        <ul className="flex flex-col gap-y-2">
          {[...afterLogoLinks, ...moreLinks].map((link, index) => {
            const isActive =
              link.href === `/${lang}/`
                ? pathname === `/${lang}` || pathname === `/${lang}/`
                : pathname.startsWith(link.href);
            return (
              <li key={`drawer-${link.href}-${index}`}>
                <Link
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`group flex items-center gap-x-4 py-2 rounded-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-white/5 hover:to-white/10 hover:shadow-lg hover:scale-105 active:scale-95 border border-transparent hover:border-white/10 ${isActive
                      ? "bg-gradient-to-r from-[#fec40e]/10 to-[#fec40e]/5 border-[#fec40e]/30 shadow-lg scale-105"
                      : ""
                    }`}
                >
                  <div
                    className={`p-2 rounded-lg bg-gradient-to-br from-gray-800 to-gray-700 group-hover:from-blue-600/20 group-hover:to-purple-600/20 transition-all duration-300 group-hover:shadow-lg ${isActive
                        ? "from-[#fec40e]/20 to-[#fec40e]/10 shadow-lg"
                        : ""
                      }`}
                  >
                    <span
                      className={`transition-transform duration-300 group-hover:scale-110 block ${isActive ? "text-[#fec40e] scale-110" : ""
                        }`}
                    >
                      {link.icon}
                    </span>
                  </div>
                  <span
                    className={`font-medium transition-colors duration-300 group-hover:text-blue-300 ${isActive ? "text-[#fec40e]" : ""
                      }`}
                  >
                    {link.label}
                  </span>
                  <div
                    className={`${isRTL ? "mr-auto" : "ml-auto"
                      } transition-opacity duration-300 ${isActive
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                      }`}
                  ></div>
                </Link>
              </li>
            );
          })}
        </ul>
        <LanguageSwitcher />
      </div>

      {/* خلفية شفافة عند فتح الـ Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60 z-40 lg:hidden backdrop-blur-sm transition-all duration-500"
          onClick={() => setDrawerOpen(false)}
        ></div>
      )}
    </>
  );
}

export default Links;
