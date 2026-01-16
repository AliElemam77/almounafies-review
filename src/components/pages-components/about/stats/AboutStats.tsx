"use client";
import { t } from "@/helpers/localization/translation";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Award,
  Building2,
  UserCheck,
  Globe,
  Headset,
  CheckCircle2,
  ChevronRight,
  ChevronLeft
} from "lucide-react";

interface StatItemProps {
  number: number;
  label: string;
  suffix?: string;
  icon: React.ReactNode;
  delay?: number;
}

function StatItem({
  number,
  label,
  suffix = "",
  icon,
  delay = 0,
}: StatItemProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        const increment = number / 50;
        const counter = setInterval(() => {
          setCount((prev) => {
            if (prev >= number) {
              clearInterval(counter);
              return number;
            }
            return Math.min(prev + increment, number);
          });
        }, 30);
        return () => clearInterval(counter);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, number, delay]);

  return (
    <motion.div
      className="text-center group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
      onViewportEnter={() => setIsVisible(true)}
    >
      <div className="relative">
        {/* Icon Background */}
        <div className="w-20 h-20 mx-auto mb-4 bg-[var(--primary-color)] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <div className="text-white text-2xl">{icon}</div>
        </div>
      </div>

      {/* Number */}
      <div className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
        {Math.floor(count)}
        {suffix}
      </div>

      {/* Label */}
      <div className="text-gray-600 font-medium text-lg">{label}</div>
    </motion.div>
  );
}

export default function AboutStats({ lang }: { lang: string }) {
  // const { t } = useTranslation();

  const stats = [
    {
      number: 1800,
      label: t("stats_happy_clients", lang),
      suffix: "+",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      delay: 0,
    },
    {
      number: 400,
      label: t("stats_destinations", lang),
      suffix: "+",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      delay: 200,
    },
    {
      number: 9,
      label: t("stats_years_experience", lang),
      suffix: "",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      delay: 400,
    },
    {
      number: 98,
      label: t("stats_satisfaction_rate", lang),
      suffix: "%",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
      delay: 600,
    },
  ];

  return (
    <section id="stats" className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-40 h-40 border border-gray-400 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 border border-gray-400 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 border border-gray-400 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[var(--secondary-color)] font-semibold text-lg">
            {t("stats_section_title", lang)}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-6">
            {t("stats_main_title", lang)}
          </h2>
          <div className="w-24 h-1 bg-[var(--secondary-color)] mx-auto rounded-full"></div>
          <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            {t("stats_description", lang)}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              number={stat.number}
              label={stat.label}
              suffix={stat.suffix}
              icon={stat.icon}
              delay={stat.delay}
            />
          ))}
        </div>

        {/* Trust Reasons Section */}
        <div className="mt-24 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 1. Experience */}
            <motion.div
              className="bg-gray-50 p-8 rounded-3xl hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="w-14 h-14 bg-[var(--secondary-color)]/10 rounded-2xl flex items-center justify-center mb-6">
                <Award className="text-[var(--secondary-color)] w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {t("stats_reason_1_title", lang)}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("stats_reason_1_desc", lang)}
              </p>
            </motion.div>

            {/* 2. Licensed Branch */}
            <motion.div
              className="bg-gray-50 p-8 rounded-3xl hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="w-14 h-14 bg-[var(--primary-color)]/10 rounded-2xl flex items-center justify-center mb-6">
                <Building2 className="text-[var(--primary-color)] w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {t("stats_reason_2_title", lang)}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t("stats_reason_2_desc", lang)}
              </p>
              <div className="space-y-2 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>{t("stats_reason_2_cr", lang)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>{t("stats_reason_2_license", lang)}</span>
                </div>
              </div>
            </motion.div>

            {/* 3. Leadership */}
            <motion.div
              className="bg-gray-50 p-8 rounded-3xl hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
                <UserCheck className="text-blue-500 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {t("stats_reason_3_title", lang)}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("stats_reason_3_desc", lang)}
              </p>
            </motion.div>

            {/* 4. Support */}
            <motion.div
              className="bg-gray-50 p-8 rounded-3xl hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Headset className="text-purple-500 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {t("stats_reason_4_title", lang)}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("stats_reason_4_desc", lang)}
              </p>
            </motion.div>

            {/* 5. Diverse Services - Large Card */}
            <motion.div
              className="bg-gradient-to-br from-[var(--primary-color)] to-[var(--primary-color)]/80 p-8 rounded-3xl shadow-xl text-white md:col-span-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                    <Globe className="text-white w-10 h-10" />
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-6">
                    {t("stats_reason_5_title", lang)}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm opacity-90">
                    {[
                      t("stats_service_1", lang),
                      t("stats_service_2", lang),
                      t("stats_service_3", lang),
                      t("stats_service_4", lang),
                      t("stats_service_5", lang),
                      t("stats_service_6", lang),
                      t("stats_service_7", lang),
                      t("stats_service_8", lang),
                      t("stats_service_9", lang),
                      t("stats_service_10", lang),
                    ].map((service, i) => (
                      <div key={i} className="flex items-center gap-2">
                        {lang === "ar" ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
                        <span>{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-gray-600 text-lg mb-6">
            {t("stats_cta_text", lang)}
          </p>
          <button className="bg-[var(--primary-color)] hover:bg-[var(--primary-color)]/90 text-white px-8 py-4 rounded-full font-semibold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg">
            {t("stats_cta_button", lang)}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
