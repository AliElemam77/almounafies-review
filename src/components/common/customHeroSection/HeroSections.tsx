"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import HeroSectionContent from "../heroSectionContent/page";

interface Message {
  id: string;
  textAr: string;
  textEn: string;
  route: string;
  sectionId?: string;
}

interface HeroSection {
  messages: Message[];
  titleEn: string;
  titleAr: string;
  descriptionEN: string;
  descriptionAr: string;
  textButtonEn?: string;
  textButtonAr?: string;
  isShowButton: boolean;
  lang?: string;
}

export default function CustomHeroSection({
  lang,
  isShowButton = false,
  textButtonEn,
  textButtonAr,
  messages,
  titleEn,
  titleAr,
  descriptionEN,
  descriptionAr,
}: HeroSection) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [showButton] = useState(isShowButton || false);
  const router = useRouter();
  const currentLang = lang;

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100); // Reduced from 1000ms to 100ms
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isVisible, messages.length]);

  const handleMessageClick = (route: string, sectionId?: string) => {
    if (sectionId) {
      // Scroll to section on current page
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to different page
      router.push(`${route}`);
    }
  };

  return (
    <div className="min-h-screen h-[calc(100vh-200px)] md:h-[calc(100vh-80px)] lg:h-[calc(100vh-100px)] bg-[var(--primary-color)] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 border border-white/20 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/20 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-1/4 right-1/2 w-20 h-20 border border-white/20 rounded-full animate-pulse delay-1500"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mt-6">
        <div className="container mx-auto  text-center">
          <HeroSectionContent
            title={currentLang === "en" ? titleEn : titleAr}
            description={currentLang === "en" ? descriptionEN : descriptionAr}
          />
          {showButton && (
            <button
              onClick={() => router.push(`${currentLang}/packages`)}
              className="text-sm md:text-lg lg:text-xl bg-[var(--secondary-color)] text-[var(--primary-color)] px-4 sm:px-6 py-2 rounded-xl font-semibold hover:bg-[var(--secondary-color)]/90 transition-colors duration-300 "
            >
              {currentLang === "en" ? textButtonEn : textButtonAr}
            </button>
          )}
        </div>

      </div>

      {/* الشخصية المتحركة - داخل الصفحة فقط */}
      <div className="absolute top-70 rtl:md:top-80  ltr:md:top-90 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
        <motion.div
          className="relative pointer-events-auto"
          initial={{ y: 100, opacity: 0, scale: 0.8 }}
          animate={{
            y: isVisible ? 0 : 100,
            opacity: isVisible ? 1 : 0,
            scale: isVisible ? 1 : 0.8,
          }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
            duration: 1.5,
          }}
        >
          {/* Character Image with Message Inside */}
          <motion.div
            className="relative w-80 h-96 sm:w-96 sm:h-[450px] md:w-[450px]  lg:w-[550px] xl:w-[650px] cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            }}
            onClick={() =>
              handleMessageClick(
                messages[currentMessageIndex].route,
                messages[currentMessageIndex].sectionId
              )
            }
          >
            <Image
              src="/assets/Group 5.webp"
              alt={
                currentLang === "en" ? "Almonafies Assistant" : "مساعد المنافس"
              }
              fill
              className="object-contain drop-shadow-2xl"
              priority
              sizes="(max-width: 640px) 320px, (max-width: 768px) 450px, (max-width: 1024px) 500px"
            />

            {/* Message Inside Character */}
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMessageIndex}
                  className="relative bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2 sm:px-6 sm:py-3 shadow-2xl border border-gray-200 cursor-pointer hover:bg-white transition-all duration-300 min-w-[180px] sm:min-w-[220px] md:min-w-[250px]"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.6 }}
                  onClick={() =>
                    handleMessageClick(
                      messages[currentMessageIndex].route,
                      messages[currentMessageIndex].sectionId
                    )
                  }
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <p className="text-[#102e4f] font-bold text-lg sm:text-xl md:text-2xl text-center mb-1">
                    {currentLang === "en"
                      ? messages[currentMessageIndex]?.textEn
                      : messages[currentMessageIndex]?.textAr}
                  </p>

                  {/* سهم بسيط - خط مع رأس سهم */}
                  <div className="flex justify-center">
                    <div className="flex flex-col items-center transition-all duration-300 hover:translate-y-2 hover:scale-110">
                      {/* الخط */}
                      <div className="w-[2px] h-2 bg-[var(--primary-color)]"></div>
                      {/* رأس السهم */}
                      <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-black"></div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Floating particles around character */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-[#ffc40e] rounded-full"
                style={{
                  left: `${10 + i * 12}%`,
                  top: `${5 + i * 10}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.3, 1, 0.3],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3 + i * 0.3,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Wave transition integrated into hero section desktop */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden hidden md:block border-b border-b-white">
        <svg
          className="w-full h-24"
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0,64 C240,0 1200,0 1440,64 L1440,96 L0,96 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </div>
  );
}
