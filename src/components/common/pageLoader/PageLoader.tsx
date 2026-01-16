import Image from "next/image";
import React from "react";

export default function PageLoader() {
  return (
    <div className="min-h-screen bg-[var(--primary-color)] flex items-center justify-center">
      <div className="flex flex-col items-center">
        {/* <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div> */}
        <div className="w-[300px] md:w-[500px]">
          <Image
            src={"/assets/logo-animation.gif"}
            width={0}
            height={0}
            alt={"logo"}
            className="object-cover w-full"
          />
        </div>
      </div>
    </div>
  );
}
