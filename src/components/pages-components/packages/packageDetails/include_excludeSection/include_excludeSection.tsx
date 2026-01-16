import { CircleCheck, CircleX } from "lucide-react";
import React from "react";

export default function Include_excludeSection({
  includes,
  excludes,
  lang,
}: {
  includes: string[];
  excludes: string[];
  lang: string;
}) {
  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {/* Includes */}
        {includes.length > 0 && (
          <div className="bg-white rounded-2xl p-6 border border-[#033042]/10 shadow-lg">
            <h3 className="text-xl font-bold text-[#033042] mb-4 flex items-center gap-2">
              <CircleCheck className="w-5 h-5 text-green-600" />
              {lang === "en" ? "What is Included" : "ما تشمله الباقة"}
            </h3>

            <ul className="space-y-3">
              {includes.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CircleCheck className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-[#033042]/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Excludes */}
        {excludes.length > 0 && (
          <div className="bg-white rounded-2xl p-6 border border-[#033042]/10 shadow-lg">
            <h3 className="text-xl font-bold text-[#033042] mb-4 flex items-center gap-2">
              <CircleX className="w-5 h-5 text-red-500" />
              {lang === "en" ? "What is Not Included" : "ما لا تشمله الباقة"}
            </h3>

            <ul className="space-y-3">
              {excludes.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CircleX className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                  <span className="text-[#033042]/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
