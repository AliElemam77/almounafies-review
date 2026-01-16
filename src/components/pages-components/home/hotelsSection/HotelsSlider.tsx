import React, { ReactElement } from "react";
import SectionButton from "@/components/common/sectionButton/SectionButton";
import { Hotel, Root } from "@/types/hotelsTypes";
import HotelsSliderClient from "./HotelsSliderClient";
import CardLoader from "@/components/common/cardLoader/CardLoader";

interface HotelsProps {
  lang: string;
  children: ReactElement;
  data: {
    sections: {
      ourHotels: {
        title: string;
        titleAr: string;
      };
    };
  };
}
export default async function Hotels({ lang, children, data }: HotelsProps) {
  let hotels: Hotel[] = [];
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/hotels`,
      { cache: "no-store" }
    );

    if (!res.ok) throw new Error("Failed to fetch hotels");

    const data: Root = await res.json();
    hotels = data.data.hotels;
  } catch (error) {
    console.error("Error fetching hotels:", error);
  }
  return (
    <div
      id="our-hotels"
      className=" container mx-auto px-4 md:px-0 overflow-hidden "
    >
      <div>{children}</div>

      {hotels.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CardLoader />
          <CardLoader />
          <CardLoader />
        </div>
      ) : (
        <>
          <HotelsSliderClient lang={lang} hotels={hotels} />

          <SectionButton
            lang={lang}
            href="/hotels"
            titleEn={data.sections.ourHotels.title}
            titleAr={data.sections.ourHotels.titleAr}
          />
        </>
      )}
    </div>
  );
}
