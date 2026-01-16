"use client";
import React, { useEffect, useState } from "react";
import { CityTour } from "@/types/cityToursTypes";
import CityToursFilters from "@/components/pages-components/city-tours/cityToursFilters/CityToursFilters";
import CityToursGrid from "@/components/pages-components/city-tours/cityToursGrid/CityToursGrid";
import { SeoPage } from "../../../../types/seoPageTypes";
import CommonHeader from "@/components/common/header/CommonHeader";
import CustomHeroSection from "@/components/common/customHeroSection/HeroSections";
import Breadcrumb from "@/components/common/breadcrumb/Breadcrumb";

const messages = [
  {
    id: "city-tours",
    textAr: "جولات المدن",
    textEn: "City Tours",
    route: "/city-tours",
    sectionId: "city-tours",
  },
];

interface Props {
  tours: CityTour[];
  total: number;
  lang: string;
  seoPage: SeoPage;
}

export default function CityToursClient({
  tours,
  total,
  lang,
  seoPage,
}: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTours, setFilteredTours] = useState<CityTour[]>(tours);
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    let filtered = tours;

    // Search filter
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(
        (tour) =>
          tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tour.titleAr.includes(searchTerm) ||
          tour.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tour.descriptionAr.includes(searchTerm) ||
          tour.city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tour.city.nameAr.includes(searchTerm)
      );
    }

    // Type filter
    if (filterType !== "all") {
      filtered = filtered.filter((tour) => {
        switch (filterType) {
          case "featured":
            return tour.isFeatured;
          case "popular":
            return tour.isPopular;
          case "half_day":
            return tour.duration.type === "half_day";
          case "full_day":
            return tour.duration.type === "full_day";
          default:
            return true;
        }
      });
    }

    setFilteredTours(filtered);
  }, [searchTerm, filterType, tours]);

  return (
    <div className="min-h-screen">
      <div className="breadcrumb-container bg-white">
        <div className="container mx-auto">
          <Breadcrumb
            lang={lang}
            items={[
              {
                label: "City Tours",
                labelAr: "جولات المدن",
                isActive: true,
              },
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <div>
        <CustomHeroSection
          lang={lang}
          messages={messages}
          textButtonAr=""
          textButtonEn=""
          isShowButton={false}
          titleEn={seoPage?.hero.hero_Title}
          titleAr={seoPage?.hero.hero_TitleAr}
          descriptionEN={seoPage?.hero.hero_Description}
          descriptionAr={seoPage?.hero.hero_DescriptionAr}
        />
      </div>

      {/* Header */}
      <div id="city-tours" className="my-4 container mx-auto px-4">
        <CommonHeader
          lang={lang}
          titleEn={seoPage?.header.header_Title}
          titleAr={seoPage?.header.header_TitleAr}
          descriptionEN={seoPage?.header.header_Description}
          descriptionAr={seoPage?.header.header_DescriptionAr}
        />
      </div>

      <div>
        <CityToursFilters
          lang={lang}
          filterType={filterType}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          setFilterType={setFilterType}
        />
        {filteredTours.length === 0 ? (
          <div className="container mx-auto px-4">
            <div className="text-center text-gray-500 py-10">
              No tours found
            </div>
          </div>
        ) : (
          <CityToursGrid
            filteredTours={filteredTours}
            total={total}
            lang={lang}
          />
        )}
      </div>
    </div>
  );
}
