import React from 'react'

export default function CopyRights({ lang }: { lang: string }) {
    return (
        <div className='text-center text-xs text-white w-full py-6 lg:bg-[var(--primary-color)] bg-gradient-to-br from-[#102e4f] via-[var(--primary-color)]/90 to-[var(--primary-color)]'>
            {lang === "en" ? "All rights reserved © 2025 AlMounafies Travel." : "جميع الحقوق محفوظة © 2025 شركة المنافس للسفر والسياحة."}
        </div>
    )
}
