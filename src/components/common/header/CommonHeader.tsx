import React from "react";


function CommonHeader({
  titleEn,
  descriptionEN,
  titleAr,
  descriptionAr,
  lang,
}: {
  titleEn: string;
  descriptionEN: string;
  titleAr: string;
  descriptionAr: string;
  lang: string;
}) {
  const currentLang = lang;
  return (
    <div className="text-center flex flex-col gap-4 md:mb-16 mb-4 container mx-auto">
      <h2 className="text-2xl md:text-5xl font-bold text-[#102e4f]  ">
        {currentLang === "en" ? titleEn : titleAr}
      </h2>
      <h3 className="text-sm md:text-lg text-gray-600  mx-auto leading-relaxed">
        {currentLang === "en" ? descriptionEN : descriptionAr}
      </h3>
    </div>
  );
  
}
export default CommonHeader;
CommonHeader.displayName = "CommonHeader";
