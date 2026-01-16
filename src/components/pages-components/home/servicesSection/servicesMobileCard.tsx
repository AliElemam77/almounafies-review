import { Daum } from "@/types/servicesType";
import Image from "next/image";

export default function ServiceMobileCard({
  lang,
  service,
}: {
  lang: string;
  service: Daum;
}) {
  return (
    <div className="cursor-pointer flex flex-col gap-4 items-center ">
      <div className="image">
        <Image
          src={service.icon?.url ? `${service.icon.url}` : "/placeholder.jpg"}
          alt={lang === "ar" ? service.icon.altAr ?? service.nameAr : service.icon.alt ?? service.name}
          width={44}
          height={44}
          className="object-cover filter group-hover:drop-shadow-lg transition-all duration-300"
        />
      </div>
      <div>
        <h3 className="text-xs font-bold text-[var(--primary-color)] text-center truncate whitespace-break-spaces">
          {lang === "ar" ? service.nameAr : service.name}
        </h3>
      </div>
    </div>
  );
}
