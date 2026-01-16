"use client";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import OurCountryCard from "./OurConturiesCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Country } from "@/types/countryTypes";

export default function CountriesSliderClient({
  countries,
  lang,
}: {
  countries: Country[];
  lang: string;
}) {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000 }}
      spaceBetween={20}
      breakpoints={{
        320: { slidesPerView: 1 },
        768: { slidesPerView: 1.4 },
        1024: { slidesPerView: 3 },
      }}
      loop={countries.length > 1}
      className="h-[450px] md:h-[450px] lg:h-[470px]"
    >
      {countries.slice(0, 10).map((country) => (
        <SwiperSlide key={country._id} className="py-4">
          <OurCountryCard
            lang={lang}
            country={{
              name: country.name,
              nameAr: country.nameAr,
              id: country.seo.slugUrl,
              image: country?.images?.coverImage?.url,
         
            }}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
