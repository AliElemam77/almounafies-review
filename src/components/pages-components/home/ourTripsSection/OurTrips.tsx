"use client";
import React, { useEffect, useMemo } from "react";
import TripCard from "./TripCard";
import SectionButton from "@/components/common/sectionButton/SectionButton";
import { useFilters } from "@/hooks/useFilters";
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { fetchCityTours } from "@/features/cityTours/cityToursSlice";
import { CityTour } from "@/types/cityToursTypes";
import CardLoader from "@/components/common/cardLoader/CardLoader";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

// import required modules
import { EffectCoverflow, Autoplay } from 'swiper/modules';

interface OurTripsProps {
  lang: string;
  data: {
    sections: {
      ourTrips: {
        title: string;
        titleAr: string;
      };
    };
  };
  children: React.ReactElement; // Simplified type logic
}

export default function Slider({ lang, children, data }: OurTripsProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { tours, loading, error } = useSelector(
    (state: RootState) => state.cityTours
  );

  const popularTours = tours.filter((tour: CityTour) => tour.isPopular);

  // Get display countries: popular first, then fill with normal countries
  const displayCountries = useMemo(() => {
    const nonPopularTours = tours.filter((tour: CityTour) => !tour.isPopular);
    const combined = [...popularTours, ...nonPopularTours];

    // Ensure we have enough slides for smooth looping (at least 6)
    let result = combined.slice(0, 10);
    while (result.length > 0 && result.length < 6) {
      result = [...result, ...result].slice(0, 10);
    }

    return result;
  }, [tours, popularTours]); // Removed popularTours from dependency as it's derived from tours, but keeping it for safety if lint complains

  const { filters } = useFilters();

  useEffect(() => {
    dispatch(fetchCityTours({ ...filters, limit: 5, page: 1 }));
  }, [filters, dispatch]);

  // Show loading state
  if (loading || error) {
    return (
      <div id="our-trips" className="px-4 overflow-hidden">
        <div className="container mx-auto px-4">
          {children}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, idx) => (
              <CardLoader key={idx} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="our-tours">
      <div className="container mx-auto overflow-hidden">
        <div>{children}</div>

        {/* Swiper Slider */}
        <div className="py-10 mt-6  scale-125">
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: false,
            }}
            pagination={false}
            modules={[EffectCoverflow, Autoplay]}
            className="mySwiper"
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
          >
            {displayCountries.map((tour: CityTour, index: number) => (
              <SwiperSlide key={tour._id+"-"+index} className="!w-auto">
                <TripCard
                  lang={lang}
                  country={tour}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <SectionButton
        lang={lang}
        href="/city-tours"
        titleEn={data.sections.ourTrips.title}
        titleAr={data.sections.ourTrips.titleAr}
      />
    </div>
  );
}
