"use client";

import { t } from "@/helpers/localization/translation";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutStory({ lang }: { lang: string }) {
  const currentLang = lang;

  return (
    <section
      id="story"
      className="py-20 bg-[var(--primary-color)] text-white overflow-x-hidden relative"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center text-white">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mt-6 mb-6">
                {t("story_main_title", currentLang)}
              </h1>
              <span className="text-[var(--secondary-color)] font-semibold text-lg">
                {t("story_section_title", currentLang)}
              </span>
              <div className="w-20 h-1 bg-[var(--secondary-color)] rounded-full mt-3"></div>
            </div>

            <div className="space-y-6 text-white leading-relaxed">
              <p className="text-lg">
                {t("story_paragraph1", currentLang)}
              </p>

              <p className="text-lg">
                {t("story_paragraph2", currentLang)}
              </p>

              <p className="text-lg">
                {t("story_paragraph3", currentLang)}
              </p>
            </div>

            <div>
              <h2 className="text-[var(--secondary-color)] font-semibold text-2xl mt-6">
                {t("story_vision_title", currentLang)}
              </h2>
              <div className="w-20 h-1 bg-[var(--secondary-color)] rounded-full mt-3" />

              <p className="text-lg mt-5">
                {t("story_vision_content", currentLang)}
              </p>
            </div>

            {/* Key Points */}
            <div>
              <h2 className="text-[var(--secondary-color)] font-semibold text-2xl mt-6">
                {t("story_mission_title", currentLang)}
              </h2>
              <div className="w-20 h-1 bg-[var(--secondary-color)] rounded-full mt-3" />
              <div className="mt-8 mb-16 grid md:grid-cols-2 gap-4">
                <div className="flex items-center ltr:space-x-3 rtl:space-x-reverse">
                  <div className="w-12 h-12 bg-white ltr:mr-2 rtl:ml-2 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-[var(--primary-color)]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-white font-medium">
                    {t("story_transparency", currentLang)}
                  </span>
                </div>

                <div className="flex items-center ltr:space-x-3 rtl:space-x-reverse">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center ltr:mr-2 rtl:ml-2">
                    <svg
                      className="w-6 h-6 text-[var(--primary-color)]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </div>
                  <span className="text-white font-medium">
                    {t("story_quality", currentLang)}
                  </span>
                </div>

                <div className="flex items-center ltr:space-x-3 rtl:space-x-reverse">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center ltr:mr-2 rtl:ml-2">
                    <svg
                      className="w-6 h-6 text-[var(--primary-color)]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <span className="text-white font-medium">
                    {t("story_safety", currentLang)}
                  </span>
                </div>

                <div className="flex items-center ltr:space-x-3 rtl:space-x-reverse">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center ltr:mr-2 rtl:ml-2">
                    <svg
                      className="w-6 h-6 text-[var(--primary-color)]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <span className="text-white font-medium">
                    {t("story_support", currentLang)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex flex-col items-center justify-center w-full"
          >
            <div className="relative w-full h-[400px] overflow-hidden">
              <Image
                src="/assets/about/branch.jpeg"
                alt={t("story_logo_alt", currentLang)}
                fill
                priority
                className="object-cover [clip-path:polygon(45%_0,61%_52%,45%_100%,0_100%,17%_52%,0_0)]"
              />
            </div>
            <div className="relative w-full h-[400px] overflow-hidden">
              <Image
                src="/assets/about/branch.jpeg"
                alt={t("story_logo_alt", currentLang)}
                fill
                priority
                className="object-cover [clip-path:polygon(100%_0,80%_50%,100%_100%,63%_100%,38%_53%,63%_0)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
