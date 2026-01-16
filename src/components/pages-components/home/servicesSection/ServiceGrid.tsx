import CardLoader from "@/components/common/cardLoader/CardLoader";
import { ServiceCard } from "@/components/pages-components/services/serviceCard";
import SectionButton from "@/components/common/sectionButton/SectionButton";
import { Daum } from "@/types/servicesType";
import ServiceModal from "../../services/servicesModal";
import Link from "next/link";
import ServiceMobileCard from "./servicesMobileCard";
import { MoreHorizontal } from "lucide-react";

export function ServicesGrid({ lang, data }: { lang: string; data: Daum[] }) {
  return (
    <>
      <div className="hidden md:grid md:grid-cols-4 gap-4 justify-center my-3 w-full ">
        {data.slice(0, 4).map((service) => (
          <ServiceModal
            key={service._id}
            lang={lang}
            service={service}
            className="w-full h-full"
          >
            <ServiceCard key={service._id} lang={lang} service={service} />
          </ServiceModal>
        ))}
      </div>

      <div className="grid grid-cols-4 md:hidden items-center justify-center divide-x divide-gray-200 gap-2">
        {data.slice(0, 3).map((service) => (
          <ServiceModal
            key={service._id}
            lang={lang}
            service={service}
            className="w-full h-full"
          >
            <ServiceMobileCard lang={lang} service={service} />
          </ServiceModal>
        ))}

        <Link
          href={`${lang}/services`}
          className="flex flex-col items-center p-2"
        >
          <div className="w-11 h-11 flex items-center justify-center rounded-full border border-[var(--primary-color)] text-[var(--primary-color)]">
            <MoreHorizontal size={20} />
          </div>
          <span className="text-xs font-bold text-[var(--primary-color)] mt-2">
            {lang === "ar" ? "المزيد" : "More"}
          </span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.length === 0 && (
          <>
            <CardLoader />
            <CardLoader />
            <CardLoader />
          </>
        )}
      </div>
      <div className="hidden md:block">
        <SectionButton
          lang={lang}
          href="/services"
          titleEn={"View All Services"}
          titleAr={"عرض جميع الخدمات"}
        />
      </div>
    </>
  );
}
