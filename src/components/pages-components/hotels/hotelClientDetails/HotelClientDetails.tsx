"use client";
import { fetchSingleHotel } from "@/features/hotels/getSingleHotelSlice";
import { AppDispatch, RootState } from "@/redux/store";
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import HotelDetailsMobileSlider from "@/components/pages-components/hotels/hotelDetailsMobileSilder/HotelDetailsMobileSlider";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";
import HotelAmenitiesSection from "@/components/pages-components/hotels/hotelAmenitiesSection/HotelAmenitiesSection";
import DetailsLoader from "@/components/common/detailsLoader/DetailsLoader";
import HotelImageGallery from "@/components/pages-components/hotels/hotelImageGallery/HotelImageGallery";
import HotelHeader from "@/components/pages-components/hotels/hotelHeader/HotelHeader";
import HotelDescription from "@/components/pages-components/hotels/hotelDescription/HotelDescription";
import HotelImageModal from "@/components/pages-components/hotels/hotelImageModal/HotelImageModal";

export default function HotelClientDetails({
  lang,
  id,
}: {
  lang: string;
  id: string;
}) {
  const currentlang = lang;
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.getOneHotel
  );

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const allImages: { url: string; type: string }[] = useMemo(() => {
    const images = [];

    if (data?.images?.coverImage?.url) {
      images.push({
        url: `${data?.images.coverImage.url}`,
        type: "cover",
      });
    }

    if (data?.images?.gallery) {
      data?.images.gallery.forEach((img) => {
        images.push({
          url: `${img.url}`,
          type: "gallery",
        });
      });
    }

    return images;
  }, [data]);

  useEffect(() => {
    dispatch(fetchSingleHotel(id as string));
  }, [dispatch, id]);

  const openModal = (imageUrl: string, index: number) => {
    setSelectedImage(imageUrl);
    setCurrentImageIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % allImages.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(allImages[nextIndex].url);
  };

  const prevImage = () => {
    const prevIndex =
      currentImageIndex === 0 ? allImages.length - 1 : currentImageIndex - 1;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(allImages[prevIndex].url);
  };

  if (loading || !data || error) {
    return (
      <div className="min-h-screen container mx-auto py-8 ">
        <DetailsLoader />
      </div>
    );
  }

  return (
    <>

      <div className="min-h-screen">
        {/* Breadcrumb Navigation */}
        <div className="breadcrumb-container">
          <div className="container mx-auto">
            <Breadcrumb
              lang={currentlang}
              items={[
                {
                  label: "Hotels",
                  labelAr: "الفنادق",
                  href: "/hotels",
                },
                {
                  label: currentlang === "en" ? data?.name : data?.nameAr,
                  labelAr: currentlang === "en" ? data?.name : data?.nameAr,
                  isActive: true,
                },
              ]}
            />
          </div>
        </div>

        {/* Image Gallery desktop - Full Width */}
        <HotelImageGallery
          allImages={allImages}
          currentlang={currentlang}
          data={data}
          openModal={openModal}
        />

        {/* Image Gallery mobile */}
        <HotelDetailsMobileSlider
          allImages={allImages}
          currentlang={currentlang}
          data={data}
          openModal={openModal}
        />

        {/* Container for the rest of the content */}
        <div className="container mx-auto px-4 md:px-0 py-8">
          {/* Header Section */}
          <HotelHeader data={data} currentlang={currentlang} />

          {/* Image Modal */}
          <HotelImageModal
            selectedImage={selectedImage}
            currentImageIndex={currentImageIndex}
            allImages={allImages}
            currentlang={currentlang}
            data={data}
            closeModal={closeModal}
            nextImage={nextImage}
            prevImage={prevImage}
          />

          <div className="grid gap-6">
            {/* Amenities */}
            <HotelAmenitiesSection data={data} currentlang={currentlang} />

            {/* Main Content */}
            <div className="space-y-6">
              {/* Description */}
              <HotelDescription data={data} currentlang={currentlang} />
            </div>

          </div>
        </div>
      </div>
    </>
  );
}