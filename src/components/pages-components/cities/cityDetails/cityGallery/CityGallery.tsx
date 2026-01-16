import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  X as CloseIcon,
} from "lucide-react";
import { City } from "@/types/citiesTypes";

interface CityGalleryProps {
  data: City;
  currentLang: string;
}

export default function CityGallery({ data, currentLang }: CityGalleryProps) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  function openGallery(startIndex: number = 0) {
    setCurrentImageIndex(startIndex);
    setGalleryOpen(true);
  }

  function closeGallery() {
    setGalleryOpen(false);
    setCurrentImageIndex(0);
  }

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === (data?.images?.length || 0) - 1 ? 0 : prev + 1
    );
  }, [data?.images?.length, setCurrentImageIndex]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? (data?.images?.length || 0) - 1 : prev - 1
    );
  }, [data?.images?.length, setCurrentImageIndex]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (!galleryOpen) return;

      if (event.key === "Escape") {
        closeGallery();
      } else if (event.key === "ArrowRight") {
        nextImage();
      } else if (event.key === "ArrowLeft") {
        prevImage();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [galleryOpen, data?.images?.length, nextImage, prevImage]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          {currentLang === "en" ? "Photo Gallery" : "معرض الصور"}
        </h2>

        {data?.images && data.images.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer"
                onClick={() => openGallery(index)}
              >
                <Image
                  src={`${image.url}`}
                  alt={`${
                    currentLang === "en"
                      ? data.images[0].alt
                      : data.images[0].altAr
                  } - Image ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {currentLang === "en"
                ? "No images available"
                : "لا توجد صور متاحة"}
            </p>
          </div>
        )}
      </motion.div>

      {/* Image Gallery Modal */}
      {galleryOpen && (
        <div
          className="fixed top-0 left-0 w-screen h-screen z-[9999] bg-black bg-opacity-95 flex items-center justify-center py-5"
          onClick={closeGallery}
          style={{ margin: 0, padding: 0 }}
        >
          <div className="relative w-screen h-screen flex items-center justify-center">
            <div
              className="relative w-full h-full max-w-[95vw] max-h-[95vh] transition-all duration-300 flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
              style={{ margin: "auto" }}
            >
              {/* Close Button */}
              <button
                onClick={closeGallery}
                className="absolute top-18 start-5 md:start-10 z-[10000] p-2.5 bg-black bg-opacity-60 hover:bg-opacity-80 backdrop-blur-sm text-white rounded-full transition-all duration-300 shadow-lg border border-white border-opacity-20 hover:scale-105 hover:rotate-90"
              >
                <CloseIcon className="w-5 h-5" />
              </button>

              {/* Image Counter */}
              <div className="absolute top-4 left-4 z-[10000] px-3 py-1.5 bg-black bg-opacity-60 backdrop-blur-sm text-white rounded-lg text-sm font-medium shadow-lg border border-white border-opacity-20">
                {currentImageIndex + 1} / {data?.images?.length || 0}
              </div>

              {/* Image Container */}
              <div className="relative flex-1 w-full py-5 top-1">
                {data?.images?.[currentImageIndex] && (
                  <Image
                    src={`${data.images[currentImageIndex].url}`}
                    alt={`${
                      currentLang === "en"
                        ? data.images[0].alt
                        : data.images[0].altAr
                    } - Image ${currentImageIndex + 1}`}
                    fill
                    className="object-contain transition-opacity duration-300"
                    priority
                    sizes="95vw"
                  />
                )}

                {/* Navigation Arrows */}
                {(data?.images?.length || 0) > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-60 hover:bg-opacity-80 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 z-[10000] shadow-lg border border-white border-opacity-20 hover:scale-105"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-60 hover:bg-opacity-80 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 z-[10000] shadow-lg border border-white border-opacity-20 hover:scale-105"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Navigation */}
              {/* {data.images.length > 1 && (
                <div className="flex gap-2 bg-black bg-opacity-60 backdrop-blur-sm p-2.5 rounded-lg border border-white border-opacity-20 shadow-lg mt-4">
                  {data.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(index);
                      }}
                      className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-110 ${index === currentImageIndex
                        ? 'bg-white shadow-md'
                        : 'bg-white bg-opacity-40 hover:bg-opacity-70'
                        }`}
                    />
                  ))}
                </div>
              )} */}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
