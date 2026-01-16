"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import HotelsSliderCard from "./HotelsSliderCard";
import { Hotel } from "@/types/hotelsTypes";

export default function HotelsSliderClient({ hotels , lang }: { hotels: Hotel[] ; lang: string }) {
  return (
    <>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 1.4 },
          1024: { slidesPerView: 3},
        }}
        loop={hotels.length > 1}
        className="h-[440px] w-full"
      >
        {hotels.slice(0, 3).map((hotel) => (
          <SwiperSlide key={hotel._id}>
            <HotelsSliderCard key={hotel._id} lang={lang} hotelData={hotel} />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
