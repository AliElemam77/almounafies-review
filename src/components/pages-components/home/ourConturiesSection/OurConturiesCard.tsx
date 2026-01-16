import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function OurConturiesCard({
  lang,
  country,
}: {
  lang: string;
  country: {
    name: string;
    nameAr: string;
    image: string | undefined;
    id: string;
  };
}) {
  const currentLang = lang;

  const bgImage = country.image
    ? `${country.image}`
    : "/assets/placeholder.jpg";

  return (
    <div className="relative rounded-3xl overflow-hidden h-96 shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 bg-gray-100 group">
      <Link
        href={`/${lang}/travel-guide/${country.id}`}
        className="absolute inset-0 z-10"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 group-hover:scale-125 group-hover:rotate-2"
          style={{ backgroundImage: `url(${bgImage})` }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-color)]/20 via-transparent to-[var(--secondary-color)]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <div className="absolute bottom-0 p-6">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-black text-2xl text-white drop-shadow-lg transition-all duration-500">
              {currentLang === "en" ? country.name : country.nameAr}
            </h3>
            <ArrowUpRight className="w-6 h-6 text-[var(--secondary-color)]" />
          </div>
        </div>
      </Link>


    </div>
  );
}
