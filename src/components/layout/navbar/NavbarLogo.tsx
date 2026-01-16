import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function NavbarLogo({ lang }: { lang: string }) {
  return (
    <Link href={`/${lang}`} className="flex-shrink-0 me-4">
      <Image
        src={
          lang === "en" ? "/assets/en-logo.png" : "/assets/ar-logo.png"
        }
        alt="logo"
        width={lang === "en" ? 150 : 100}
        height={50}
        className="transition-transform duration-300 hover:scale-105"
      />
    </Link>
  );
}
