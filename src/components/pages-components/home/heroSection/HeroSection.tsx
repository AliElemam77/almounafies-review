"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export default function HeroSectionvideo() {
  const [videoSize, setVideoSize] = useState(1000);

  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const heroLeftImages = [
    {
      src:
        currentLang === "en"
          ? "/assets/en-L-web-hero.png"
          : "/assets/L-web-hero.png",
      width: 350,
      height: 400,
      mobileWidth: 100,
      mobileHeight: 150,
    },
    {
      src:
        currentLang === "en"
          ? "/assets/en-R-mobile-hero.png"
          : "/assets/L-mobile-hero.png",
      width: 350,
      height: 400,
      mobileWidth: 150,
      mobileHeight: 190,
    },
  ];
  const heroRightImages = [
    {
      src:
        currentLang === "en"
          ? "/assets/en-L-mobile-hero.png"
          : "/assets/R-mobile-hero.png",
      width: 400,
      height: 335,
      mobileWidth: 100,
      mobileHeight: 120,
    },
    {
      src:
        currentLang === "en"
          ? "/assets/en-L-web-hero.png"
          : "/assets/R-web-hero.png",
      width: 400,
      height: 335,
      mobileWidth: 100,
      mobileHeight: 120,
    },
  ];

  useEffect(() => {
    // Image rotation timer
    const imageTimer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => {
          const newIndex =
            (prev + 1) %
            Math.min(heroLeftImages.length, heroRightImages.length);
          return newIndex;
        });
        setIsTransitioning(false);
      }, 300);
    }, 6000);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const maxScroll = 500;
      const scrollProgress = Math.min(currentScrollY / maxScroll, 1);
      const newSize = 1080 + (1400 - 746) * scrollProgress + 70;
      setVideoSize(newSize);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(imageTimer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [heroLeftImages.length, heroRightImages.length]);

  return (
    <>
      <section className=" bg-[#102e4f] md:rounded-none relative min-h-screen border-b-4 border-b-red-600  flex flex-col items-center justify-center overflow-x-hidden overflow-y-hidden z-0 md:z-[300] -mt-45 ">
        {/* Decorative Text in Large Screen */}
        <div className="hidden lg:flex justify-center flex-col pb-20 pt-20 items-center ">
          <h1 className="text-white/90 rtl:text-[60px] text-[50px] font-bold  text-center">
            {currentLang === "en"
              ? "Your next dream destination...What's on your mind?"
              : "وين تحب تبدأ مغامرتك الجاية؟"}
          </h1>
          <h2 className="text-white/90 text-lg md:text-xl lg:text-2xl font-medium drop-shadow-lg animate-fade-in-delay">
            {currentLang === "en"
              ? "Book your next adventure with us today!"
              : "احجز رحلتك القادمة معنا اليوم!"}
          </h2>
          <button className="bg-[var(--secondary-color)] text-[var(--primary-color)] px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:bg-[var(--secondary-color)]/90 transition-colors duration-300 flex items-center gap-2 group text-xl mt-7">
            {currentLang === "en" ? "Book Now" : "احجز الآن"}
          </button>
        </div>

        {/* iPad Text - Video Only Mode */}
        <div className="hidden md:flex lg:hidden justify-center flex-col pb-10 pt-10 items-center ">
          <h1 className="text-white/90 text-[40px] font-bold text-center">
            {currentLang === "en"
              ? "Your next dream destination...What's on your mind?"
              : "وين تحب تبدأ مغامرتك الجاية؟"}
          </h1>
          <h2 className="text-white/90 text-lg font-medium drop-shadow-lg animate-fade-in-delay">
            {currentLang === "en"
              ? "Book your next adventure with us today!"
              : "احجز رحلتك القادمة معنا اليوم!"}
          </h2>
          <button className="bg-[var(--secondary-color)] text-[var(--primary-color)] px-4 py-2 rounded-xl font-semibold hover:bg-[var(--secondary-color)]/90 transition-colors duration-300 flex items-center gap-2 group text-lg mt-5">
            {currentLang === "en" ? "Book Now" : "احجز الآن"}
          </button>
        </div>

        {/* left top image in mobile */}
        <div className="absolute wave-animate-top-right lg:hidden bottom-80 md:bottom-100  left-2 md:left-10 animate-float-slow overflow-hidden z-[1000] ">
          {heroLeftImages.map((img, index) => (
            <Image
              key={index}
              src={img.src}
              alt={
                img.src.includes("L-web-hero")
                  ? "معالم سياحية مميزة"
                  : "وجهات سياحية رائعة"
              }
              width={img.mobileWidth}
              height={img.mobileHeight}
              className={`W-full h-full object-contain drop-shadow-lg transition-all duration-500 ease-in-out ${index === currentImageIndex && !isTransitioning
                  ? "opacity-100 transform translate-x-0"
                  : "opacity-0 transform -translate-x-10 absolute"
                }`}
              sizes="150px"
              priority={index === 0}
            />
          ))}
        </div>

        {/* right bottom image in mobile */}
        <div className="absolute lg:hidden wave-animate-top-right bottom-50  right-0 md:right-10 animate-float-slow overflow-hidden z-[1000]">
          {heroRightImages.map((img, index) => (
            <Image
              key={index}
              src={img.src}
              alt={
                img.src.includes("R-mobile-hero")
                  ? "معالم تاريخية مميزة"
                  : "مناظر طبيعية خلابة"
              }
              width={img.mobileWidth}
              height={img.mobileHeight}
              className={`object-contain drop-shadow-lg transition-all duration-500 ease-in-out ${index === currentImageIndex && !isTransitioning
                  ? "opacity-100 transform translate-x-0"
                  : "opacity-0 transform translate-x-10 absolute"
                }`}
              sizes="120px"
              priority={index === 0}
              style={{
                width: `${img.mobileWidth}px`,
                height: `${img.mobileHeight}px`,
              }}
            />
          ))}
        </div>

        {/* Video and Images Container with (images in desktop view) */}
        <div className="relative z-10 flex items-center justify-center bg-transparent px-6 md:px-0 hero-section-ipad">
          {/* Main Video */}
          <div
            className="relative w-full rounded-2xl overflow-hidden transition-all duration-500 ease-out z-[200] aspect-[4/3] md:w-auto md:aspect-auto md:max-w-none hero-video-container"
            style={{
              width:
                window.innerWidth >= 1024
                  ? `${videoSize}px`
                  : window.innerWidth >= 768
                    ? "700px"
                    : "auto",
              height:
                window.innerWidth >= 1024
                  ? `719px`
                  : window.innerWidth >= 768
                    ? "400px"
                    : "auto",
            }}
          >
            {/* Video */}
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
              src={"/vd.mp4"}
            />

            {/* Video Controls Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 text-white"></div>
            </div>
          </div>

          {/* Top Left Image - above video - Hidden on iPad */}
          {heroLeftImages.map((img, index) => (
            <div
              key={index}
              className={`absolute hidden lg:block -top-2 -left-50 z-[900] transition-all duration-500 ease-in-out ${isTransitioning
                  ? "opacity-0 transform -translate-x-20"
                  : "opacity-100 transform translate-x-0"
                }`}
            >
              <Image
                src={img.src}
                alt={
                  img.src.includes("L-web-hero")
                    ? "معالم سياحية مميزة"
                    : "وجهات سياحية رائعة"
                }
                width={img.width}
                height={img.height}
                className={`object-cover rounded-lg wave-animate-top-right transition-all duration-500 ease-in-out w-full ${index === currentImageIndex && !isTransitioning
                    ? "opacity-100 transform translate-x-0"
                    : "opacity-0 transform -translate-x-20 absolute"
                  }`}
                priority
              />
            </div>
          ))}
          {/* Top Right Image - above video - Hidden on iPad */}
          {heroRightImages.map((img, index) => (
            <div
              key={index}
              className={`absolute hidden lg:block -top-40 -right-40 z-[900] transition-all duration-500 ease-in-out ${isTransitioning
                  ? "opacity-0 transform translate-x-20"
                  : "opacity-100 transform translate-x-0"
                }`}
            >
              <Image
                src={img.src}
                alt={
                  img.src.includes("R-mobile-hero")
                    ? "معالم تاريخية مميزة"
                    : "مناظر طبيعية خلابة"
                }
                width={img.width}
                height={img.height}
                className={`object-cover rounded-lg wave-animate-top-right transition-all duration-500 ease-in-out ${index === currentImageIndex && !isTransitioning
                    ? "opacity-100 transform translate-x-0"
                    : "opacity-0 transform translate-x-20 absolute"
                  }`}
                priority
              />
            </div>
          ))}
        </div>
        {/* </div> */}

        {/* Wave transition integrated into hero section desktop */}
        {/* <div className="absolute bottom-0 left-0 w-full overflow-hidden hidden md:block">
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
        </div> */}

        {/* Wave transition integrated into hero section mobile */}

        {/* Decorative Text in mobile view */}
        <div className="absolute md:hidden bottom-20 flex items-center justify-center pointer-events-none z-[500]">
          <div className="text-center px-4">
            <h1 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold mb-2 drop-shadow-2xl animate-fade-in">
              {t("Almonafies")}
            </h1>
            <p className="text-white/90 text-lg md:text-xl lg:text-2xl font-medium drop-shadow-lg animate-fade-in-delay">
              {t("mobile_hero_supTitle")}
            </p>
            {/* Decorative line */}
            <div className="w-full h-1 bg-[var(--secondary-color)] mx-auto mt-4 rounded-full shadow-lg animate-fade-in-delay-2"></div>
          </div>
        </div>
      </section>
    </>
  );
}
