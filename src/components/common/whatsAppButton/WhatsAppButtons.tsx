"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function WhatsAppButton({ number }: { number: string }) {
  const [showMessage, setShowMessage] = useState(true);

  const messages = ["contact us"];

  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setShowMessage(false);
    }, 5000);
  }, [messages.length]);

  return (
    <div className="fixed bottom-20 md:bottom-8 end-7 z-[9999999999999999999]">
      {/* message */}
      <div
        className={`absolute -top-16  end-0 transform transition-all duration-500 ease-in-out ${
          showMessage
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="relative bg-white rounded-2xl shadow-2xl px-4 py-3 w-[200px] border border-gray-100">
          {/* message arrow */}
          <div className="absolute -bottom-2 end-6 w-4 h-4 bg-white transform rotate-45 border-r border-b border-gray-100"></div>

          {/* message content */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <p className="text-gray-800 text-sm font-medium leading-tight">
              {messages[currentMessageIndex]}
            </p>
          </div>

          {/* نقاط متحركة */}
          <div className="flex gap-1 mt-1 justify-end">
            <div
              className="w-1 h-1 bg-green-400 rounded-full animate-bounce"
              style={{ animationDelay: "0ms" }}
            ></div>
            <div
              className="w-1 h-1 bg-green-400 rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className="w-1 h-1 bg-green-400 rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
        </div>
      </div>

      {/* زرار الواتساب */}
      <Link
        href={`https://wa.me/${number}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 block"
        aria-label="whatsapp_label"
      >
        <div className="flex flex-start items-center">
          <div className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] flex items-center justify-center rounded-full relative">
            {/* دائرة نابضة في الخلفية */}
            <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20"></div>
            <Image
              src="/assets/whatsapp_white.svg"
              alt="WhatsApp Icon"
              width={35}
              height={35}
              className="relative z-10"
            />
          </div>

          <div className="overflow-hidden transition-all duration-300 ease-in-out max-w-0 group-hover:max-w-[150px] whitespace-nowrap">
            <span
              className="px-3 text-sm font-medium"
              style={{
                direction: "ltr",
                unicodeBidi: "bidi-override",
              }}
            >
              {number}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
