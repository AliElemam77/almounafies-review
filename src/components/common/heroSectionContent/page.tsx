import React from "react";

export default function HeroSectionContent({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
        {title}
      </h1>
      <p className="text-sm md:text-lg lg:text-xl text-white/90 mb-2  mx-auto px-4">
        {description}
      </p>
    </div>
  );
}
