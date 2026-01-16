import {
  // address,
  // addressAr,
  email,
  phoneNumber,
} from "@/helpers/globalData/getGlobalData";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ContactSection = ({ lang }: { lang: string }) => {
  return (
    <div className="">
      {/* Desktop Layout - Hidden on mobile */}
      <div className="hidden lg:block">
        <div className="relative overflow-hidden bg-[var(--secondary-color)] rounded-t-4xl border border-blue-200/30 shadow-2xl backdrop-blur-sm">
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/10 rounded-full translate-y-12 -translate-x-12"></div>

          {/* Content container */}
          <div className="relative container mx-auto px-8 py-6">
            <div className="flex items-center justify-evenly gap-8">
              {/* Email Section */}
              <div className="group email flex-1 max-w-sm">
                <a
                  href={`mailto:${email ?? "info@almounafies.com"}`}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/60 hover:shadow-lg hover:scale-105 hover:-translate-y-1"
                >
                  <div className="relative">
                    <div className="relative p-3 rounded-full shadow-lg group-hover:shadow-xl transition-all duration-300">
                      <Image
                        width={50}
                        height={50}
                        src="/assets/email.svg"
                        alt="email"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col" dir={lang === "ar" ? "rtl" : "ltr"}>
                    <span className="text-gray-700 text-center font-medium mb-1 group-hover:text-[var(--primary-color)] transition-colors duration-300">
                      {lang === "en" ? "Support & Customer Service" : "الدعم الفني وخدمة العملاء"}
                    </span>
                    <div
                      dir={lang === "ar" ? "rtl" : "ltr"}
                      className="text-white text-center font-bold text-lg group-hover:text-[var(--primary-color)] transition-colors duration-300"
                    >
                      <ul>
                        <li>support@almounafies.com</li>
                        <li>info@almounafies.com</li>
                      </ul>
                    </div>
                  </div>
                </a>
              </div>

              {/* Elegant Divider */}
              <div className="relative">
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
              </div>

              {/* Phone Section */}
              <div className="group phone flex-1 max-w-sm">
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/60 hover:shadow-lg hover:scale-105 hover:-translate-y-1"
                >
                  <div className="relative">
                    <div className="relative p-3 rounded-full shadow-lg group-hover:shadow-xl transition-all duration-300">
                      <Image
                        width={50}
                        height={50}
                        src="/assets/whatsapp.svg"
                        alt="email"
                      />{" "}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-700 font-medium mb-1 group-hover:text-[var(--primary-color)] transition-colors duration-300">
                      {lang === "en" ? "Team Is Ready to Assist You" : "فريق الدعم جاهز لخدمتكم"}
                    </span>
                    <p
                      dir="ltr"
                      className="text-white font-bold text-lg group-hover:text-[var(--primary-color)] transition-colors duration-300"
                    >
                      {phoneNumber}
                    </p>
                  </div>
                </a>
              </div>

              {/* Elegant Divider */}
              <div className="relative">
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
              </div>

              {/* Address Section */}
              <div className="group address flex-1 max-w-fit">
                <Link href={"https://maps.app.goo.gl/q8vMz1GunWBKmu8a8"}>
                  <div className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/60 hover:shadow-lg hover:scale-105 hover:-translate-y-1 cursor-pointer">
                    <div className="relative">
                      <div className="relative p-3 rounded-full shadow-lg group-hover:shadow-xl transition-all duration-300">
                        <Image
                          width={50}
                          height={50}
                          src="/assets/location.svg"
                          alt="email"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-gray-700 text-center font-medium mb-1 group-hover:text-[var(--primary-color)] transition-colors duration-300">
                        {lang === "en" ? "Visit Our Office in Dubai" : "تفضلوا بزيارتنا في مكتبنا بدبي"}
                      </span>
                      <p
                        dir={lang === "ar" ? "rtl" : "ltr"}
                        className="text-white text-center font-medium text-base  group-hover:text-[var(--primary-color)] transition-colors duration-300 leading-tight"
                      >
                        {/* {lang === "en" ? address : addressAr} */}
                        {lang === "en" ? <span> 29 RD Itihad - Port Saeed - Dirah - Dubai - United Arab Emirates</span>
                          : <span>29ط الاتحاد - بور سعيد - ديرة - دبي - الإمارات العربية المتحدة</span>
                        }
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout - Visible only on mobile */}
      <div className="lg:hidden bg-white rounded-lg shadow-sm">
        {/* Header */}
        <div className="p-4 ">
          <span className="text-lg font-medium text-gray-900">
            {lang === "en" ? "Need Help?" : "بحاجة لمساعدتنا؟"}
          </span>
        </div>

        {/* Contact Options */}
        <div className="divide-y divide-gray-100">
          {/* WhatsApp */}
          <a
            href={`https://wa.me/${phoneNumber.replace(/\s+/g, "")}`}
            className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10  rounded-full flex items-center justify-center">
                <Image
                  width={50}
                  height={50}
                  src="/assets/whatsapp.svg"
                  alt="email"
                />
              </div>
              <div>
                <span className="font-medium text-gray-900">
                  {lang === "en" ? "Support Team Is Ready to Assist You" : "فريق الدعم جاهز لخدمتكم"}
                </span>
                <p className="text-sm text-gray-500" dir="ltr">
                  {phoneNumber}
                </p>
              </div>
            </div>
            {lang === "en" && (
              <ChevronRight className="w-5 h-5 text-gray-400" />
            )}
            {lang === "ar" && <ChevronLeft className="w-5 h-5 text-gray-400" />}{" "}
          </a>

          {/* Email */}
          <a
            href={`mailto:${email ?? "info@almounafies.com"}`}
            className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10  rounded-full flex items-center justify-center">
                <Image
                  width={50}
                  height={50}
                  src="/assets/email.svg"
                  alt="email"
                />
              </div>
              <div>
                <span className="font-medium text-gray-900">
                  {lang === "en" ? "Support & Customer Service" : "الدعم الفني وخدمة العملاء"}
                </span>
                <div className="text-sm text-gray-500" dir="ltr">
                  <ul>
                    <li>support@almounafies.com</li>
                    <li>info@almounafies.com</li>
                  </ul>
                </div>
              </div>
            </div>
            {lang === "en" && (
              <ChevronRight className="w-5 h-5 text-gray-400" />
            )}
            {lang === "ar" && <ChevronLeft className="w-5 h-5 text-gray-400" />}{" "}
          </a>

          {/* Visit Us */}
          <Link href={"https://maps.app.goo.gl/q8vMz1GunWBKmu8a8"}>
            <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors duration-200 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10  rounded-full flex items-center justify-center">
                  <Image
                    width={50}
                    height={50}
                    src="/assets/location.svg"
                    alt="email"
                  />{" "}
                </div>
                <div>
                  <span className="font-medium text-gray-900">
                    {lang === "en" ? "Visit Our Office in Dubai" : "تفضلوا بزيارتنا في مكتبنا بدبي"}
                  </span>
                  <div className="text-sm text-gray-500">{lang === "en" ? <span> 29RD Itihad - Port Saeed - Dirah - Dubai - UAE</span>
                    : <span>29ط الاتحاد - بور سعيد - ديرة - دبي - الإمارات العربية المتحدة</span>
                  }</div>
                </div>
              </div>
              {lang === "en" && (
                <ChevronRight className="w-5 h-5 text-gray-400" />
              )}
              {lang === "ar" && <ChevronLeft className="w-5 h-5 text-gray-400" />}
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
