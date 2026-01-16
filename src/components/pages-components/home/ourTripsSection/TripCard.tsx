import WhatsIcon from "@/components/common/whatsUpIcon/WhatsIcon";
import Image from "next/image";
import React from "react";
import { CityTour } from "@/types/cityToursTypes";
import Link from "next/link";
import { t } from "@/helpers/localization/translation";
import { phoneNumber } from "@/helpers/globalData/getGlobalData";
import { useSwiperSlide } from "swiper/react";

interface TravelCardProps {
  country: CityTour;
  lang: string;
}

const TripCard = React.memo(function TripCard({
  country,
  lang,
}: TravelCardProps) {
  const currentLang = lang;
  const { isActive, isPrev, isNext } = useSwiperSlide();

  const isCenter = isActive;
  const isVisibleSlide = isActive || isPrev || isNext;

  return (
    <div
      className={`relative w-64 sm:w-72 md:w-80 h-72 sm:h-80 md:h-96 rounded-2xl md:rounded-3xl overflow-hidden shadow-md transition-all duration-500 mx-auto scale-100 ${isVisibleSlide ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
    >
      {isCenter ? (
        <Link href={`/${lang}/city-tours/${country.seo.slugUrl}`}>
          <Image
            src={
              country.images?.coverImage
                ? `${country.images.coverImage.url}`
                : "/assets/placeholder.jpg"
            }
            alt={
              currentLang === "en"
                ? country?.images?.coverImage?.alt ?? country?.title
                : country?.images?.coverImage?.altAr ?? country?.titleAr
            }
            fill
            className="object-cover"
            sizes="(max-width: 768px) 280px, 320px"
            priority={isCenter}
          />

          {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" /> */}

          <div className="absolute inset-0 flex flex-col gap-y-3 justify-end p-4 md:p-6 text-white">
            <h3
              className={`font-bold mb-2 transform transition-all duration-300 md:group-hover:translate-y-[-4px] text-xl md:text-2xl`}
            >
              {currentLang === "en" ? country.title : country.titleAr}
            </h3>

            {/* Contact Us Button */}
            <div className="mb-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(
                    `https://wa.me/${phoneNumber}?text=${currentLang === "en"
                      ? `iam%20interested%20in%20${country.title}`
                      : `انا%20مهتم%20بـ${country.titleAr}`
                    }`,
                    "_blank"
                  );
                }}
                className=" w-full bg-green-700 flex justify-between items-center text-white opacity-85 hover:opacity-100  px-3 py-2 rounded-[8px] text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer hover:scale-105"
              >
                <p>{t("contact_by_whatsapp", currentLang)}</p>
                <div className="w-5 h-5">
                  <WhatsIcon />
                </div>
              </button>
            </div>
          </div>
        </Link>
      ) : (
        <div>
          <Image
            src={
              country?.images?.coverImage
                ? `${country.images.coverImage.url}`
                : "/assets/placeholder.jpg"
            }
            alt={
              currentLang === "en"
                ? country?.images?.coverImage?.alt ?? country.title
                : country?.images?.coverImage?.altAr ?? country.titleAr
            }
            fill
            className="object-cover"
            sizes="(max-width: 768px) 280px, 320px"
            priority={isCenter}
          />

          {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" /> */}

          <div className="absolute inset-0 flex flex-col gap-y-3 justify-end p-4 md:p-6 text-white">
            <h3
              className={`font-bold mb-2 transform transition-all duration-300 md:group-hover:translate-y-[-4px] text-lg md:text-xl`}
            >
              {currentLang === "en" ? country.title : country.titleAr}
            </h3>

            {/* Contact Us Button */}
            <div className="mb-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(
                    `https://wa.me/+10101005050?text=${currentLang === "en"
                      ? `iam%20interested%20in%20${country.title}`
                      : `انا%20مهتم%20بـ${country.titleAr}`
                    }`,
                    "_blank"
                  );
                }}
                className="w-full bg-green-700 flex justify-between items-center text-white opacity-85 hover:opacity-100  px-3 py-2 rounded-[8px] text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer hover:scale-105"
              >
                <p>{t("contact_by_whatsapp", currentLang)}</p>
                <div className="w-5 h-5">
                  <WhatsIcon />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default TripCard;
