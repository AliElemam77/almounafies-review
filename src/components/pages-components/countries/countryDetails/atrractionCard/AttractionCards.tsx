import React from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { useTranslation } from "react-i18next";

interface AttractionCardProps {
  attraction: {
    _id: string;
    name: string;
    nameAr: string;
    description: string;
    descriptionAr: string;
    images?: Array<{
      fullUrl: string;
      url: string;
    }>;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
}

const AttractionCard: React.FC<AttractionCardProps> = ({ attraction }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <div className="bg-white rounded-2xl flex flex-col w-full h-[300px] overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
      {/* Attraction Image */}
      <div className="relative w-full h-3/4 overflow-hidden">
        <Image
          width={400}
          height={300}
          src={attraction.images?.[0]?.fullUrl || "/assets/asset-1.jpeg"}
          alt={
            currentLang === "en"
              ? `Tourist attraction: ${attraction.name}`
              : `معلم سياحي: ${attraction.nameAr}`
          }
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Photo Count Badge */}
        {attraction.images && attraction.images.length > 1 && (
          <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <Camera className="w-3 h-3" />
            <span>{attraction.images.length}</span>
          </div>
        )}

        <div className="absolute bottom-3 left-3 text-white">
          <h3 className="text-lg font-bold leading-tight">
            {currentLang === "en" ? attraction.name : attraction.nameAr}
          </h3>
        </div>
      </div>

      <div className="p-3 flex flex-col justify-between">
        {/* Description */}
        <p className="text-gray-600 mb-4  leading-relaxed text-sm">
          {currentLang === "en"
            ? attraction.description
            : attraction.descriptionAr}
        </p>
      </div>
    </div>
  );
};

export default AttractionCard;
