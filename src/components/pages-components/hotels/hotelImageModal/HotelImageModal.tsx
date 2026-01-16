"use client";
import Image from "next/image";
import React from "react";

interface HotelImageModalProps {
  selectedImage: string | null;
  currentImageIndex: number;
  allImages: { url: string; type: string, alt?: string; altAr?: string }[];
  currentlang: string;
  data: {
    name: string;
    nameAr: string;
  };
  closeModal: () => void;
  nextImage: () => void;
  prevImage: () => void;
}

export default function HotelImageModal({
  selectedImage,
  currentImageIndex,
  allImages,
  currentlang,
  data,
  closeModal,
  nextImage,
  prevImage,
}: HotelImageModalProps) {
  if (!selectedImage) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-xl bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="relative max-w-5xl max-h-full">
        {/* Navigation Arrows */}
        {allImages.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 text-4xl z-10 bg-black bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center"
            >
              {currentlang === "en" ? "‹" : "›"}
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 text-4xl z-10 bg-black bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center"
            >
              {currentlang === "en" ? "›" : "‹"}
            </button>
          </>
        )}

        {/* Main Image */}
        <Image
          width={1000}
          height={1000}
          src={allImages[currentImageIndex]?.url || ""}
          alt={`${currentlang === "en" ? (allImages[0].alt ?? data.name) : (allImages[0].altAr ?? data.nameAr)} - Image ${currentImageIndex + 1} of ${allImages.length}`}
          className="max-w-full max-h-[80vh] object-contain rounded-lg"
        />

        {/* Image Counter */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
          {currentImageIndex + 1} / {allImages.length}
        </div>
      </div>

      {/* Click outside to close */}
      <div className="absolute inset-0 -z-10" onClick={closeModal}></div>
    </div>
  );
}
