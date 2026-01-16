"use client";
import { useState, useEffect } from "react";
import { Daum } from "@/types/servicesType";
import { MessageCircleQuestionMark, PhoneCall, X } from "lucide-react";
import Image from "next/image";
import { phoneNumber } from "@/helpers/globalData/getGlobalData";

export default function ServiceModal({
  service,
  children,
  lang,
  className,
}: {
  service: Daum;
  children?: React.ReactNode;
  lang: string;
  className: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <>
      {/* Trigger */}
      <div onClick={() => setOpen(true)} className={className}>
        {children}
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[99999999] ">
          <div className="bg-white top-4 flex flex-col gap-4 rounded-2xl shadow-lg ps-6 pe-3 py-4 md:max-w-lg w-11/12 relative max-h-[90vh] md:max-h-[100vh]">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              onClick={() => setOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-evenly">
              <div className="icon">
                <Image
                  src={
                    service.icon?.url
                      ? `${service.icon.url}`
                      : "/assets/placeholder.jpg"
                  }
                  alt={lang === "ar" ? service.nameAr : service.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 object-contain"
                />
              </div>
              <hr className="h-12 border-r border-gray-300" />
              <div className="flex flex-col w-1/2">
                <h2 className="text-2xl text-[var(--primary-color)] font-bold ">
                  {lang === "ar" ? service.nameAr : service.name}
                </h2>
                <p className="text-gray-600 text-xs md:text-base">
                  {lang === "ar" ? service.summaryAr : service.summary}
                </p>
              </div>
            </div>
            <hr className=" w-full text-gray-300" />
            <div className="flex flex-col">
              <p className="flex gap-2 text-[var(--primary-color)] font-bold">
                <MessageCircleQuestionMark className="w-5 h-5 " />
                {lang === "ar" ? "طريقة الاستخدام" : "How to use this service"}
              </p>
              <p className="text-gray-600 text-xs md:text-base">
                {lang === "ar" ? service.methodAr : service.method}
              </p>
            </div>
            <hr className=" w-full text-gray-300" />
            <div className="flex items-center justify-between bg-gray-100 p-4 rounded-2xl w-full">
              <div className="flex flex-col  items-start w-full ">
                <p className="flex items-center gap-2 text-[var(--primary-color)] font-bold">
                  <PhoneCall className="w-4 h-4 " />
                  {lang === "ar" ? "تواصل معنا" : "Contact us"}
                </p>
                <a
                  dir="ltr"
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600"
                >
                  {phoneNumber}
                </a>
              </div>
                 <Image
                  src="/assets/whatsapp.svg"
                  alt="whatsapp"
                  width={24}
                  height={24}
                  className="w-8 h-8 object-contain"
                />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

