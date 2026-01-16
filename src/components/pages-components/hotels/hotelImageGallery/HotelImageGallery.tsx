"use client";
import Image from "next/image";
import React from "react";

interface HotelImageGalleryProps {
  allImages: { url: string; type: string, alt?: string; altAr?: string }[];
  currentlang: string;
  data: {
    name: string;
    nameAr: string;
  };
  openModal: (imageUrl: string, index: number) => void;
}

export default function HotelImageGallery({
  allImages,
  currentlang,
  data,
  openModal,
}: HotelImageGalleryProps) {
  return (
    <div className="w-full mb-6 h-[400px] hidden md:grid grid-cols-4 grid-rows-3">
      {/* Main Image - Cover Image */}
      <div className="col-span-3 row-span-3 overflow-hidden">
        <Image
          width={800}
          height={400}
          src={allImages[0]?.url || "/assets/placeholder.jpg"}
          alt={`${currentlang === "en" ? data.name: data.nameAr}`}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
          onClick={() => openModal(allImages[0]?.url, 0)}
        />
      </div>

      {/* Side Images Grid - Gallery Images */}
      <div className="col-span-1 row-span-3 grid grid-rows-3">
        {/* First Gallery Image */}
        {allImages[1] && (
          <div className="row-span-1 overflow-hidden">
            <Image
              width={200}
              height={130}
              src={allImages[1].url}
              alt={`${currentlang === "en" ? (allImages[0].alt ?? data.name) : (allImages[0].altAr ?? data.nameAr)} - Gallery Image 1`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => openModal(allImages[1].url, 1)}
            />
          </div>
        )}

        {/* Second Gallery Image */}
        {allImages[2] && (
          <div className="row-span-1 overflow-hidden">
            <Image
              width={200}
              height={130}
              src={allImages[2].url}
              alt={`${currentlang === "en" ? (allImages[0].alt ?? data.name) : (allImages[0].altAr ?? data.nameAr)} - Gallery Image 2`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => openModal(allImages[2].url, 2)}
            />
          </div>
        )}

        {/* Third Gallery Image with overlay if more images exist */}
        {allImages[3] && (
          <div className="row-span-1 relative overflow-hidden ">
            <Image
              width={200}
              height={130}
              src={allImages[3].url}
              alt={`${currentlang === "en" ? (allImages[0].alt ?? data.name) : (allImages[0].altAr ?? data.nameAr)} - Gallery Image 3`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => openModal(allImages[3].url, 3)}
            />
            {/* Overlay for more images */}
            {allImages.length > 4 && (
              <div
                className="absolute inset-0 backdrop-blur-xl bg-opacity-50 flex items-center justify-center hover:bg-opacity-40 transition-all duration-300 cursor-pointer"
                onClick={() => openModal(allImages[3].url, 3)}
              >
                <div className="text-white text-center space-y-1">
                  <div className="text-xl font-bold">
                    +{allImages.length - 4}
                  </div>
                  <div className="text-xs">
                    {currentlang === "en" ? "More Images" : "الصور المزيدة"}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
