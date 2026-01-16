"use client";

import { motion } from "framer-motion";

import { t } from "@/helpers/localization/translation";

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}

function ValueCard({ icon, title, description, delay = 0 }: ValueCardProps) {
  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10 }}
    >
      <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full relative overflow-hidden group-hover:scale-105">
        
        {/* Icon */}
        <div className="w-16 h-16 bg-[#102e4f] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">
          <div className="text-white text-2xl">
            {icon}
          </div>
        </div>

        {/* Content */}
        <h3 className="text-2xl font-bold text-gray-800 mb-4 relative z-10">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed relative z-10">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function AboutValues({ lang }: { lang: string }) {



  // Fallback values in case translations don't load
  const fallbackValues = {
    ar: {
      section_title: "قيمنا",
      main_title: "ما نؤمن به",
      description: "قيمنا هي الأساس الذي نبني عليه جميع خدماتنا وعلاقاتنا مع عملائنا وشركائنا",
      quality_title: "الجودة والتميز",
      quality_description: "نلتزم بتقديم أعلى مستويات الجودة في جميع خدماتنا، من اختيار الوجهات إلى تنظيم الرحلات وخدمة العملاء.",
      passion_title: "شغف السفر",
      passion_description: "نؤمن بأن السفر يثري الروح ويوسع الآفاق، ونسعى لنقل هذا الشغف لعملائنا من خلال تجارب سفر استثنائية.",
      customer_service_title: "خدمة العملاء",
      customer_service_description: "عملاؤنا هم محور اهتمامنا، نقدم لهم الدعم والمساعدة على مدار الساعة لضمان تجربة سفر مريحة وممتعة.",
      innovation_title: "الابتكار والتطوير",
      innovation_description: "نواكب أحدث التطورات في صناعة السياحة ونستخدم التكنولوجيا الحديثة لتحسين خدماتنا باستمرار.",
      safety_title: "الأمان والثقة",
      safety_description: "نضع سلامة عملائنا في المقدمة ونتتعامل مع شركاء موثوقين لضمان رحلات آمنة ومطمئنة.",
      diversity_title: "التنوع والشمولية",
      diversity_description: "نقدم باقات متنوعة تناسب جميع الأذواق والميزانيات، من الرحلات الاقتصادية إلى الرحلات الفاخرة."
    },
    en: {
      section_title: "Our Values",
      main_title: "What We Believe In",
      description: "Our values are the foundation upon which we build all our services and relationships with our clients and partners",
      quality_title: "Quality and Excellence",
      quality_description: "We are committed to providing the highest levels of quality in all our services, from destination selection to trip organization and customer service.",
      passion_title: "Travel Passion",
      passion_description: "We believe that travel enriches the soul and broadens horizons, and we strive to convey this passion to our clients through exceptional travel experiences.",
      customer_service_title: "Customer Service",
      customer_service_description: "Our customers are the center of our attention, we provide them with support and assistance around the clock to ensure a comfortable and enjoyable travel experience.",
      innovation_title: "Innovation and Development",
      innovation_description: "We keep up with the latest developments in the tourism industry and use modern technology to continuously improve our services.",
      safety_title: "Safety and Trust",
      safety_description: "We put the safety of our customers first and work with trusted partners to ensure safe and secure trips.",
      diversity_title: "Diversity and Inclusion",
      diversity_description: "We offer diverse packages that suit all tastes and budgets, from budget trips to luxury trips."
    }
  };

  const currentLang = lang || 'ar';
  const fallback = fallbackValues[currentLang as keyof typeof fallbackValues] || fallbackValues.ar;

  const getText = (key: string) => {
    const translation = t(key, currentLang);
    // If translation returns the key itself, use fallback
    if (translation === key) {
      return fallback[key.replace('values_', '') as keyof typeof fallback] || translation;
    }
    return translation;
  };


  const values = [
    {
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: getText("values_quality_title"),
      description: getText("values_quality_description"),
      delay: 0
    },
    {
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: getText("values_passion_title"),
      description: getText("values_passion_description"),
      delay: 0.2
    },
    {
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: getText("values_customer_service_title"),
      description: getText("values_customer_service_description"),
      delay: 0.4
    },
    {
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: getText("values_innovation_title"),
      description: getText("values_innovation_description"),
      delay: 0.6
    },
    {
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: getText("values_safety_title"),
      description: getText("values_safety_description"),
      delay: 0.8
    },
    {
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: getText("values_diversity_title"),
      description: getText("values_diversity_description"),
      delay: 1.0
    }
  ];

  return (
    <section id="values" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#d4af37] font-semibold text-lg">
            {getText("values_section_title")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-6">
            {getText("values_main_title")}
          </h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
          <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto">
            {getText("values_description")}
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <ValueCard
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
              delay={value.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
}








