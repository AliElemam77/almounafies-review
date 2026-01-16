import WhatsIcon from "@/components/common/whatsUpIcon/WhatsIcon";
import { Zap } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function NavWhatsIcon( {number, lang}:{number:string, lang:string}) {
  return (
    <Link
      href={`https://wa.me/${number}`}
      target="_blank"
      dir="ltr"
      className="flex items-center justify-evenly gap-1 bg-white/10 rounded-3xl px-2 py-2"
    >
      <div className="text-white/90 w-6 h-6">
        <WhatsIcon />
      </div>
      <div className="flex flex-col items-start">
        <div className="flex items-center gap-1">
          <Zap
            className="w-4 h-4 text-black/10"
            fill="var(--secondary-color)"
          />
          <span className="text-[10px] text-white/90 font-extrabold">
            {lang === "en" ? "Available 24/7" : "نخدمك 24/7"}
          </span>
        </div>
        <span className="text-white font-bold text-xs hidden md:block">
          {number}
        </span>
      </div>
    </Link>
  );
}
