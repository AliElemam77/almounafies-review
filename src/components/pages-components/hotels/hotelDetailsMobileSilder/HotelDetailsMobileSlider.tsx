"use client";

import Image from "next/image";
import { Swiper, SwiperSlide, } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules"; 
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HotelDetailsMobileSlider({
  allImages,
  currentlang,
  data,
}: {
  allImages: { url: string,  }[];
  currentlang: string;
  data: { name: string; nameAr: string };
  openModal: (url: string, index: number) => void;
}) {
  return (
    <div className="md:hidden w-full">
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        className="h-[250px] w-full"
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        loop
        modules={[Pagination, Autoplay]} 
      >
        {allImages.map((image, index) => (
          <SwiperSlide key={index} className="pb-9"> 
            <div key={index} className="overflow-hidden h-full w-full">
              <Image
                width={400}
                height={300}
                src={image.url}
                alt={currentlang === "en" ? data.name : data.nameAr}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                // onClick={() => openModal(image.url, index)}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
