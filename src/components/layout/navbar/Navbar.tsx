import React from "react";
import Links from "./Links";
import Image from "next/image";
import LanguageSwitcher from "../../common/language-switcher/LanguageSwitcher";
import NavbarLogo from "./NavbarLogo";
import NavWhatsIcon from "./NavWhatsIcon";

function Navbar({ number, lang }: { number: string; lang: string }) {
  const currentLang = lang;
  return (
    <div className="w-full   bg-[#102e4f] top-0 z-[70] sticky ">
      {/* Desktop Layout  */}
      <div className="hidden lg:flex items-center container justify-between">
        {/* {/* Logo } */}
        <NavbarLogo lang={currentLang} />
        {/* Links */}
        <div className=" flex ltr:justify-center rtl:justify-center items-center gap-2">
          <Links position="desktop" lang={currentLang} />
        </div>
        <NavWhatsIcon number={number} lang={currentLang} />
        {/* Language Switcher */}
        <LanguageSwitcher />
      </div>

      {/* iPad Layout  */}
      <div className="hidden md:flex lg:hidden items-center justify-between px-6 py-3">
        <Image
          src={
            currentLang === "en" ? "/assets/en-logo.png" : "/assets/ar-logo.png"
          }
          alt="logo"
          width={currentLang === "en" ? 130 : 85}
          height={45}
          className="transition-transform duration-300 hover:scale-105"
        />
        <LanguageSwitcher />
      </div>

      {/* Mobile Layout - Centered logo only */}
      <div className="flex flex-col justify-start items-center p-2 md:hidden">
        <Image
          src={
            currentLang === "en" ? "/assets/en-logo.png" : "/assets/ar-logo.png"
          }
          alt={
            currentLang === "en"
              ? "Almonafies Travel & Tourism Logo"
              : "شعار المنافس للسياحة والسفر"
          }
          width={currentLang === "en" ? 120 : 80}
          height={50}
          className="transition-transform duration-300 hover:scale-105"
        />
        <p className="text-white/90  text-[12px] w-5/6 text-center">
          {currentLang === "en"
            ? "Your next dream destination...What's on your mind?"
            : "وين تحب تبدأ مغامرتك الجاية؟"}
        </p>
      </div>

      {/* iPad Navigation - Horizontal below header */}
      <div className="hidden  lg:hidden">
        <Links position="ipad" lang={currentLang} />
      </div>

      {/* Mobile Navigation - Bottom fixed */}
      <Links position="mobile" lang={currentLang} />
    </div>
  );
}

export default Navbar;
