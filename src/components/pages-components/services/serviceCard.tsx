import { Daum } from "@/types/servicesType";
import Image from "next/image";

export function ServiceCard({
  lang,
  service,
}: {
  lang: string;
  service: Daum;
}) {
  return (
    <div className="group p-6 w-full h-full rounded-3xl border-2 border-gray-100 flex flex-col items-center text-center shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 bg-gradient-to-br from-white to-gray-50 cursor-pointer overflow-hidden relative">
      <div className="absolute top-0 right-0 w-20 md:w-30 h-20 md:h-30 bg-gradient-to-br from-[var(--primary-color)]/5 to-[var(--secondary-color)]/15 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-700" />

      <div className="relative mb-6 rounded-3xl group-hover:scale-110 group-hover:-translate-y-3 transition-all duration-300 z-10">
        <Image
          src={
            service.icon?.url
              ? `${service.icon.url}`
              : "/assets/placeholder.jpg"
          }
          alt={lang === "ar" ? service.icon.altAr ?? service.nameAr : service.icon.alt ?? service.name}
          width={84}
          height={84}
          className=" object-contain filter group-hover:drop-shadow-lg transition-all duration-300"
        />
      </div>

      <h3
        className={`text-xs md:text-xl  font-bold text-[var(--primary-color)] z-10 relative  `}
      >
        {lang === "ar" ? service.nameAr : service.name}
      </h3>

      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-[var(--primary-color)] group-hover:w-16 transition-all duration-500 rounded-t-full" />
    </div>
  );
}
