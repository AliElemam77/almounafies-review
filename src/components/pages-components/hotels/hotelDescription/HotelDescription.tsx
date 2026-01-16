"use client";
import React from "react";
import parse from 'html-react-parser';
interface HotelDescriptionProps {
  data: {
    description: string;
    descriptionAr: string;
  };
  currentlang: string;
}

export default function HotelDescription({ data, currentlang }: HotelDescriptionProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-extrabold text-gray-900 mb-4">
        {currentlang === "en" ? "Description" : " وصف الفندق"}
      </h2>
      <div className="text-gray-700 leading-relaxed mb-4 text-editor">
        {currentlang === "en" ? parse(`${data?.description.replace("<br>", "")}`) : parse(`${data?.descriptionAr.replace("<br>", "\n")}`)}
      </div>
    </div>
  );
}
