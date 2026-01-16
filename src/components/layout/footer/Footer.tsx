"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Home,
  PlaneTakeoff,
  Hotel,
  Phone,
  InfoIcon,
  LocationEdit,
  Handshake,
  Menu,
  ShieldQuestionMark,
  Building2,
  Newspaper,
  MessageCircleQuestionMark,
} from "lucide-react";
import { t } from "@/helpers/localization/translation";
import { socialLinks } from "@/helpers/globalData/getGlobalData";
import ContactSection from "./contactSection";
export interface Root {
  contactInfo: ContactInfo;
}

export interface ContactInfo {
  phones: Phone[];
  whatsapp: Whatsapp[];
  emails: Email[];
  addresses: Address[];
}

export interface Phone {
  number: string;
  label: string;
  labelAr: string;
  isPrimary: boolean;
  isWhatsApp: boolean;
  countryCode: string;
  _id: string;
  id: string;
}

export interface Whatsapp {
  number: string;
  label: string;
  labelAr: string;
  isPrimary: boolean;
  message: string;
  messageAr: string;
  _id: string;
  id: string;
}

export interface Email {
  email: string;
  label: string;
  labelAr: string;
  isPrimary: boolean;
  department: string;
  _id: string;
  id: string;
}

export interface Address {
  street: string;
  streetAr: string;
  city: string;
  cityAr: string;
  country: string;
  countryAr: string;
  postalCode: string;
  label: string;
  labelAr: string;
  isPrimary: boolean;
  _id: string;
  id: string;
}

function Footer({
  lang,
  description,
  descriptionAr,
}: {
  lang: string;
  description: string;
  descriptionAr: string;
  footerContactInfo?: ContactInfo;
}) {
  const currentLang = lang;
  const quickLinks = [
    { href: `/${lang}`, label: t("home", lang), icon: <Home size={16} /> },
    {
      href: `/${lang}/packages`,
      label: t("packages", lang),
      icon: (
        <Image
          src="/assets/Packages.svg"
          alt="packages"
          width={16}
          height={16}
        />
      ),
    },
    {
      href: `/${lang}/trips`,
      label: t("trips", lang),
      icon: <PlaneTakeoff size={16} />,
    },
    {
      href: `/${lang}/hotels`,
      label: t("hotels", lang),
      icon: <Hotel size={16} />,
    },
    {
      href: `/${lang}/cities`,
      label: t("cities", lang),
      icon: <LocationEdit size={16} />,
    },
    {
      href: `/${lang}/city-tours`,
      label: t("city_tours", lang),
      icon: <Building2 size={16} />,
    },
    {
      href: `/${lang}/travel-guide`,
      label: t("countries", lang),
      icon: (
        <Image
          src="/assets/Tour Guide.svg"
          alt="tour guide"
          width={16}
          height={16}
        />
      ),
    },
    {
      href: `/${lang}/services`,
      label: t("services", lang),
      icon: <InfoIcon size={16} />,
    },
    {
      href: `/${lang}/blog`,
      label: t("blog", lang),
      icon: <Newspaper size={16} />,
    },
  ];

  const pagesLinks = [
    {
      href: `/${lang}/terms`,
      label: t("terms_and_conditions", lang),
      icon: <Menu size={16} />,
    },
    {
      href: `/${lang}/privacy`,
      label: t("privacy_policy", lang),
      icon: <ShieldQuestionMark size={16} />,
    },
  ];

  const supportLinks = [
    {
      href: `/${lang}/about`,
      label: t("about", lang),
      icon: <Handshake size={16} />,
    },
    {
      href: `/${lang}/contact`,
      label: t("contact", lang),
      icon: <Handshake size={16} />,
    },
    {
      href: `/${lang}/faqs`,
      label: t("faq", lang),
      icon: <MessageCircleQuestionMark size={16} />,
    },
  ];

  const paymentWays = [
    {
      image: "/assets/ADCB.webp",
    },
    {
      image: "/assets/Apple_Pay.webp",
    },
    {
      image: "/assets/MasterCard.webp",
    },
    {
      image: "/assets/samsung-pay.webp",
    },
    {
      image: "/assets/visa-logo.webp",
    },
  ];
  return (
    <footer className=" text-white" dir={currentLang === "ar" ? "rtl" : "ltr"}>
      {/* Top footer */}
      <ContactSection lang={lang} />
      {/* Main Footer Content */}
      <div className="w-full py-12 lg:bg-[var(--primary-color)] bg-gradient-to-br from-[#102e4f] via-[var(--primary-color)]/90 to-[var(--primary-color)]">
        <div className="container px-4 mx-auto">
          <div className="hidden lg:flex lg:justify-between lg:items-start w-full">
            <div className="">
              {/* Company Info & Logo */}
              <div className="flex flex-col ltr:items-start rtl:items-start">
                <div className="mb-6">
                  <Image
                    src={
                      currentLang === "en"
                        ? "/assets/en-footer-logo.svg"
                        : "/assets/main-logo.png"
                    }
                    alt={
                      currentLang === "en" ? "Almounafies Logo" : "شعار المنافس"
                    }
                    width={190}
                    height={70}
                    className="transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <p className="text-gray-300  leading-relaxed mb-6">
                  {currentLang === "en" ? description : descriptionAr}
                </p>
              </div>
            </div>
            <div className="text-center">
              {/* Quick Links */}
              <div className="text-xl font-bold mb-6 bg-white bg-clip-text text-transparent ltr:text-left rtl:text-right">
                {currentLang === "en" ? "Quick Links" : "روابط سريعة"}
              </div>
              <ul className="space-y-3 flex flex-col items-start">
                {quickLinks.map((link, index) => (
                  <li key={index} className="">
                    <Link
                      href={link.href}
                      className="group flex items-center gap-3 text-gray-300 hover:text-[var(--secondary-color)] transition-all duration-300 ltr:hover:translate-x-2 rtl:hover:-translate-x-2"
                    >
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        {link.icon}
                      </span>
                      <span className="relative">
                        {link.label}
                        <span
                          className="absolute -bottom-1 ltr:left-0 rtl:right-0 w-0 h-0.5 bg-[var(--secondary-color)] transition-all duration-300 group-hover:w-full"
                        ></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center">
              {/* Quick Links */}
              <div className="text-xl font-bold mb-6 bg-white bg-clip-text text-transparent ltr:text-left rtl:text-right">
                {currentLang === "en" ? "Social Media" : " التواصل الاجتماعي"}
              </div>
              <ul className="space-y-3 flex flex-col ltr:items-start rtl:items-start">
                {socialLinks.data?.map((link, index) => (
                  <li key={index} className="">
                    <Link
                      href={link.url}
                      className="group flex items-center gap-3 text-gray-300 hover:text-[var(--secondary-color)] transition-all duration-300 ltr:hover:translate-x-2 rtl:hover:-translate-x-2"
                    >
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        {
                          <Image
                            src={
                              link.desktopIcon?.url
                                ? `${link.desktopIcon.url}`
                                : "/placeholder.jpg"
                            }
                            alt={link.username}
                            width={30}
                            height={30}
                          />
                        }
                      </span>
                      <span className="relative text-md font-extrabold">
                        {link.platform}
                        <span
                          className="absolute -bottom-1 ltr:left-0 rtl:right-0 w-0 h-0.5 
                          bg-[var(--secondary-color)] transition-all duration-300 group-hover:w-full"
                        ></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center">
              {/* Services */}
              <div className="text-xl font-bold mb-6 bg-white bg-clip-text text-transparent ltr:text-left rtl:text-right">
                {currentLang === "en" ? "Legal" : "قانوني"}
              </div>
              <ul className="space-y-3 flex flex-col ltr:items-start rtl:items-start">
                {pagesLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-3 text-gray-300 hover:text-white transition-all duration-300 ltr:hover:translate-x-2 rtl:hover:-translate-x-2"
                    >
                      {link.icon && (
                        <span className="transition-transform duration-300 group-hover:scale-110">
                          {link.icon}
                        </span>
                      )}
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-1 ltr:left-0 rtl:right-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center">
              {/* Services */}
              <div className="text-xl font-bold mb-6 bg-white bg-clip-text text-transparent ltr:text-left rtl:text-right">
                {currentLang === "en" ? "Support" : "الدعم"}
              </div>
              <ul className="space-y-3 flex flex-col ltr:items-start rtl:items-start">
                {supportLinks.map((service, index) => (
                  <li key={index}>
                    <Link
                      href={service.href}
                      className="group flex items-center gap-3 text-gray-300 hover:text-white transition-all duration-300 ltr:hover:translate-x-2 rtl:hover:-translate-x-2"
                    >
                      {service.icon && (
                        <span className="transition-transform duration-300 group-hover:scale-110">
                          {service.icon}
                        </span>
                      )}
                      <span className="relative">
                        {service.label}
                        <span className="absolute -bottom-1 ltr:left-0 rtl:right-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mobile and Tablet Layout */}
          <div className="grid grid-cols-1 lg:hidden gap-8 pb-12 ">
            {/* Company Info & Logo */}
            <div className="w-full text-center md:col-span-3">
              <div className="flex flex-col items-center">
                <div className="mb-6">
                  <Image
                    src={
                      currentLang === "en"
                        ? "/assets/en-footer-logo.svg"
                        : "/assets/main-logo.png"
                    }
                    alt={
                      currentLang === "en" ? "Almonafies Logo" : "شعار المنافس"
                    }
                    width={120}
                    height={70}
                    className="transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <p className="text-gray-300 text-center leading-relaxed mb-6">
                  {currentLang === "en"
                    ? "We provide the best tourism and travel services to make your trip an unforgettable experience. Discover the world with us in a distinctive and comfortable style."
                    : "نحن نقدم أفضل الخدمات السياحية والسفر لجعل رحلتك تجربة لا تُنسى. اكتشف العالم معنا بأسلوب مميز ومريح."}
                </p>

                {/* Social Media Links */}
                <div className="flex flex-wrap gap-3 justify-center">
                  {socialLinks.data?.slice(0, 6).map((social, index) => (
                    <Link
                      key={index}
                      href={social.url}
                      className={`p-3 rounded-full bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:shadow-lg ${social.platform} group`}
                      aria-label={social.username}
                      title={social.username}
                    >
                      <div className="transition-transform  duration-300 group-hover:rotate-12">
                        <Image
                          src={
                            social.mobileIcon?.url || "/assets/placeholder.jpg"
                          }
                          alt={social.username}
                          width={20}
                          height={20}
                          className="w-5 h-5"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Quick Links */}
              <div className="text-2xl font-bold mb-6 text-center bg-white bg-clip-text text-transparent">
                {currentLang === "en" ? "Quick Links" : "روابط سريعة"}
              </div>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-7 mx-auto justify-items-start md:justify-items-center">
                {quickLinks.map((link, index) => (
                  <li key={index} className="flex justify-center">
                    <Link
                      href={`${link.href}`}
                      className="group flex items-center gap-3 transition-all duration-300 ltr:hover:translate-x-2 rtl:hover:-translate-x-2"
                    >
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        {link.icon}
                      </span>
                      <span className="relative underline underline-offset-8 group-hover:no-underline">
                        {link.label}
                        <span className="absolute -bottom-1 ltr:left-0 rtl:right-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* payment ways */}
      <div className="flex bg-gradient-to-bl from-[#102e4f] via-[var(--primary-color)]/90 to-[var(--primary-color)] lg:bg-[var(--primary-color)] justify-center items-center gap-2 text-sm">
        {paymentWays.map((paymentWay, index) => (
          <div key={index} className="relative w-10 h-10">
            <Image
              src={paymentWay.image}
              alt="payment way"
              fill
              className="object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
      <div className="lg:pb-0 lg:bg-[var(--primary-color)]  bg-gradient-to-tl from-[#102e4f] via-[var(--primary-color)]/90 to-[var(--primary-color)] ">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-8">
            <div className="flex flex-col items-center  gap-2 text-sm">
              <p className=" text-white">
                {currentLang === "en" ? "Commercial register:" : "سجل التجاري:"}
              </p>
              <p className=" text-gray-400">2595436</p>
            </div>
            <div className="flex flex-col items-center gap-2 text-sm">
              <p className=" text-white">
                {currentLang === "en"
                  ? "Travel & Tourism license:"
                  : "رقم ترخيص خدمات السفر و السياحة:"}
              </p>
              <p className=" text-gray-400">1501411</p>
            </div>
            <div className="flex flex-col items-center gap-2 text-sm">
              <p className=" text-white">
                {currentLang === "en" ? "Commercial license:" : "الفئة:"}
              </p>
              <p className=" text-gray-400">
                {currentLang === "en" ? "" : "مقدم خدمات سفر و سياحة عامة"}
              </p>
            </div>
            <div className="flex flex-col items-center gap-2 text-sm ">
              <p className=" text-white">
                {currentLang === "en" ? "Organization license:" : "الجهة:"}
              </p>
              <p className=" text-gray-400 text-center  md:text-start">
                {currentLang === "en" ? "Regulating Authority: Ministry of Economy – Tourism Sector (United Arab Emirates)" : "وزارة الاقتصاد – قطاع السياحة (الإمارات العربية المتحدة)"}
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Footer */}
      <div className="lg:hidden pb-23 lg:pb-0 lg:bg-[var(--primary-color)] bg-gradient-to-tr from-[#102e4f] via-[var(--primary-color)]/90 to-[var(--primary-color)] ">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <div className="text-gray-400 text-sm text-center ">
              {currentLang === "en"
                ? "© 2025 Almonafies. All rights reserved"
                : "© 2025 المنافس. جميع الحقوق محفوظة"}
            </div>
            <div className="flex gap-4 text-sm">
              <Link
                href={`/${currentLang}/privacy`}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                {currentLang === "en" ? "Privacy Policy" : "سياسة الخصوصية"}
              </Link>
              <Link
                href={`/${currentLang}/terms`}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                {currentLang === "en"
                  ? "Terms & Conditions"
                  : "الشروط والأحكام"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
