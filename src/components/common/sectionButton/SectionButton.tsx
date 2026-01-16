import { Plane } from 'lucide-react'
import Link from 'next/link';
import React from 'react'

export default function SectionButton({titleEn, titleAr, href ,lang}: {titleEn: string, titleAr: string, href?: string ,lang?: string}) {
    const currentLang = lang;
    
    if (!href) {
        return null;
    }
    
  return (
        <Link href={`/${currentLang}/${href}`} className="text-center mt-16 block w-fit mx-auto">
          <button aria-label={currentLang === "en" ? titleEn : titleAr} className="text-sm md:text-lg bg-[var(--primary-color)] text-white px-8 py-4 rounded-xl font-semibold hover:text-[var(--secondary-color)] hover:shadow-lg transition-all duration-300 flex items-center gap-2 mx-auto hover:scale-105 hover:-translate-y-5 cursor-pointer">
            <Plane size={24} />
            {currentLang === "en"
              ? titleEn
              : titleAr}
          </button>
        </Link>
  )
}
