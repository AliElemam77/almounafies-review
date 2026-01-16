"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import Link from "next/link";

const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/F17q1VFsMQTeCNSc8";

export default function Testimonials({ children, lang }: { children: React.ReactNode, lang: string }) {
    const reviews = [
        {
            "username": "Konoz Balat",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjV3Kclohuuu_0L8yHbmsn8klT5naXRfTseFJvQ-Sflnv-t-3qxZ=w36-h36-p-rp-mo-br100",
            "user_info": "2 reviews · 3 photos",
            "comment": "السلام عليكم السفره كانت جدا رائعه و استمتعت فيها  افضل اختيار واشكر استاذه نوران محمد على ذوقها وحسن تعاملها معي و الله ما قصرت بشي ❤️",
            "comment_date": "4 weeks ago",
            "stars": 5
        },
        {
            "username": "bandr Alsha'lan",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjUiDpVfaFXZmWNfiBBrj4nCEKN2OuRUXqJXnJE4E1GH6rCwMkhwcA=w36-h36-p-rp-mo-br100",
            "user_info": "1 review",
            "comment": "كانت تجربتي مع الشركة رائعة بكل معنى الكلمة، وأوصي بها للعائلات. رتبت لي السيدة حنين عصام برنامجًا سياحيًا زرت فيه جميع الأماكن الرائعة …",
            "comment_date": "a month ago",
            "stars": 5
        },
        {
            "username": "محمد ال دويش",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjV7BkIQTZOHxwaXY67Su2yucYdcGr13-wXyFEz7t7YnHy72xG4=w36-h36-p-rp-mo-br100",
            "user_info": "5 reviews · 5 photos",
            "comment": "الكلام يعجز عن وصف الخدمة والمتابعه والاسلوب الي يقدمونه مشاءالله سهوله ومتابعه واهتمام طول السفره الله يعطيهم الف الف عافيه اشكر الاخت هاجر و الاخت مريم 10 ايام ماخلوني لحضه بكل تفاصيل الرحله انصح الكل يتعامل معهم بصراحه اجمل 10 ايام بتركيا",
            "comment_date": "5 months ago",
            "stars": 5
        },
        {
            "username": "Khaled aldbess",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjUY3IQlJMkHmi6LWkVGi_p2qgmRtgThjgHYCEl_s_oGU7rHNw8X=w36-h36-p-rp-mo-br100",
            "user_info": "12 reviews · 2 photos",
            "comment": "‏أخذت من عندهم رحلة جورجيا وكانت جدا مميزة\n‏ونشكر خدمة العملاء على اختيار الوجهة السياحية في نفس المدينة\n‏والأستاذ عبد الرحمن  والاستاذه بنست والاستاذه بوضى والاستاذه نوران\n‏ما قصروا شركة المنافس  🌹🌹🌹 …",
            "comment_date": "a month ago",
            "stars": 5
        },
        {
            "username": "Mask_20_AR",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjWfdFEbSiPEplUYVwSZqv4UBEdUsEh5Ibl6y9yy0VthM6_-mrz3=w36-h36-p-rp-mo-br100",
            "user_info": "6 reviews",
            "comment": "صراحة تجرّبه رائعه مع شركة المنافس. والأخت آلاء ومريم كانو متعاونين ومتابعين لأبعد حدوكانت احلى رحله",
            "comment_date": "5 months ago",
            "stars": 5
        },
        {
            "username": "Yomena Faisal",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjWPF_2eUuiZAaBmUljy4ATbhSdSG7oldY_lp6RDrb4gRg5lffbZ=w36-h36-p-rp-mo-br100",
            "user_info": "1 review",
            "comment": "شركة المنافس قدّموا لنا تجربة سفر لبـاكو فوق الممتازة. البرنامج كان مليان فعاليات ممتعة، وكل شيء كان منظم بشكل يخليك مستمتع من أول يوم لآخر يوم. الأستاذة نضال كانت مثال للأخلاق والتعاون والاحترافية. شكراً لها على اهتمامها وتواصلها المستمر.",
            "comment_date": "a month ago",
            "stars": 5
        },
        {
            "username": "Yehia Ezat414",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjUmysBUHBHMp7RMPb2Wv3ckNShfVLuQqrx49AOIoLhwC8On-Btw=w36-h36-p-rp-mo-br100",
            "user_info": "2 reviews",
            "comment": "أحب أوجّه كلمة شكر للأخت منة مصطفى، تعبت معي كثير وتعاملها قمة في الذوق والاحتراف. الخدمة ممتازة والمصداقية عندكم واضحة. تجربة تعامل جدًا مريحة. يعطيكم العافية وما قصّرتوا",
            "comment_date": "a month ago",
            "stars": 5
        },
        {
            "username": "سهام فيصل",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjUgNVwztEdIT11YKtmtd1ev-vAOcsOCEAJPIeCg5sQjset5vaU=w36-h36-p-rp-mo-br100",
            "user_info": "5 reviews",
            "comment": "تجربتي معهم تجربة ناجحة وكانت رحلة إلى الشمال التركي ، يتميزون بالمصداقية وسرعة الاستجابة خاصة الأخ محمود ، كان متابع طوال الرحلة . بعد وصولي إلى الفندق وجدته دون المتوقع وطلبت تغييره وفعلا تم ذلك . أشكرهم و إن شاء الله لن يكون آخر التعامل معهم",
            "comment_date": "5 months ago",
            "stars": 5
        },
        {
            "username": "SaaD X7",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjXaLMn0xMabkDv9OD0vpWW5NfBX4IopInfQUdhkwV8Kd2XBY1QM4w=w36-h36-p-rp-mo-br100",
            "user_info": "2 reviews",
            "comment": "شركة المنافس منتهين من زمان شغلهم محترم ومرتب\nوالأستاذة حنين تعاملها ولا أروع تهتم تتابع وتشرح لك كل الخيارات\nأول مرة أحس حجزي كان سهل لهالدرجة أنصح فيهم وبقوة",
            "comment_date": "a month ago",
            "stars": 5
        },
        {
            "username": "Amir Alhamed",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjVk8osFiiRBnb2Xhu7odxtdSU9M4VjHi1yQNZYABu1iOi934rDT=w36-h36-p-rp-mo-br100",
            "user_info": "1 review",
            "comment": "تعاملت مع شركه (المنافس للسفر) وعن تجربة أقولها خدمة تشرح الصدر.\nالأستاذة حنين كانت ذوق وتجاوبها رهيب ترتّب وتحجز وتضبط لك كل شي بلا وجع راس\nالصراحة ناس يشكرون",
            "comment_date": "a month ago",
            "stars": 5
        },
        {
            "username": "Dr.Ehsan Habeeb",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjUUAGz8RJiQVcNXR-LtMYQM3Yj838N_FtQYgS0y_NCWNw3GyhyT=w36-h36-p-rp-mo-ba3-br100",
            "user_info": "Local Guide · 15 reviews · 8 photos",
            "comment": "تجربة السفر إلى سوتشي - روسيا. تم توفير السائق والمواصلات والباكج السياحي من قبل أ. منّه والمتابعه وقت الرحلة اول بأول من قبل أ. مريم. كانت تجربة ناجحة ولله الحمد وحتى لما واجهت مشكلة مع شريحة الانترنت كان التجاوب سريع وتم حل الموضوع بشكل احترافي وسريع. سعيد بالتعامل معاهم وان شاء الله يستمر التعامل في الرحلات القادمة.",
            "comment_date": "4 months ago",
            "stars": 5
        },
        {
            "username": "Fatma Helal",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjWunUhzcxkVuWLb5-Qd95SUv0CbOrsGlh9T_6bmuLcDKdJlk6D4RQ=w36-h36-p-rp-mo-br100",
            "user_info": "1 review",
            "comment": "صراحة من أفضل شركات السفر اللي تعاملت معها.\nحنين الله يجزاها خير رتّبت لي كل التفاصيل بدون أي تعقيد",
            "comment_date": "a month ago",
            "stars": 5
        },
        {
            "username": "Fajr",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjUcRvxaKn4FW7d-H6fuan0cE7705QaBaEtBLr_fYj3b-3aw3fav=w36-h36-p-rp-mo-br100",
            "user_info": "3 reviews",
            "comment": "تجربة مميزة للسفر في موسكو مع الشركة وخصوصًا مع الاستاذة بسنت الجندي جدًا متعاونه وتقدم شغلها بكل حب واستوعبت الطلبات كلها الله يسعدها باذن الله مو اخر تعامل مع الشركة ومع استاذة بسنت🤍 …",
            "comment_date": "a month ago",
            "stars": 5
        },
        {
            "username": "Mahmoud Abdo",
            "profile_pic": "https://lh3.googleusercontent.com/a/ACg8ocL7dTyxBnHX8AZZVIf1Y8ZZNvVrkT3K80LxQT0F-zchKqv3MA=w36-h36-p-rp-mo-br100",
            "user_info": "1 review",
            "comment": "سافرت دبي عن طريق شركة المنافس للسياحة، بصراحة فرق كبير في التنظيم، الأستاذة حنين كانت متعاونة وسهّلت علينا",
            "comment_date": "a week ago",
            "stars": 5
        },
        {
            "username": "Raaj Raee",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjUh3moQgrlla2Br2ZZcmiQj3UeavZ-7ZDhTubcYrUaP7lj9oG7lDA=w36-h36-p-rp-mo-br100",
            "user_info": "1 review · 24 photos",
            "comment": "أنصح بشدة باختيار  شركة المنافس لمن يبحث عن تجربة سياحية خالية من المتاعب وغنية بالمحتوى. جهدهم في تقديم قيمة حقيقية للعملاء يستحق الثناء واشكر بالتحديد الاخت أميره والاخت مريم لتقديم اهتمامها طوال الرحله وترتيب البرنامج الرائع",
            "comment_date": "4 months ago",
            "stars": 5
        },
        {
            "username": "Ali Elemam",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjVDv9KVmd6ZWjALI8PujA1WGYPj2UIoepydvpu0CL_5-HPOenk=w36-h36-p-rp-mo-br100",
            "user_info": "2 reviews · 1 photo",
            "comment": "شركة المنافس من أفضل الشركات اللي اتعاملت معاها، خدمة ممتازة وتعامل راقي جدًا.\nشكراً للأستاذ سيف غالي على المتابعة والاهتمام ❤❤",
            "comment_date": "4 months ago",
            "stars": 5
        },
        {
            "username": "muhammad alganzoury",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjVYCzzrQhTXoSCA09mMVJ82MWbh4MQl0U78iG90YmhPmSKPlvi9=w36-h36-p-rp-mo-br100",
            "user_info": "3 reviews",
            "comment": "انصح بالتعامل مع الشركة ثقة و احترافية واحترام وزوق و متعاونين جدا و اخص بالشكر الاستاذة فاطمة المصريه …",
            "comment_date": "3 weeks ago",
            "stars": 5
        },
        {
            "username": "منصور أباالحسن",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjX7Z58CK6GguU4RZf-MsJl9zZFmkckKHXQL5sL4O9RIfbHq6TI-=w36-h36-p-rp-mo-br100",
            "user_info": "1 review · 2 photos",
            "comment": "الميزة سرعة التجاوب معنا واحنا في السفر وتقديم الخدمات في حال اي ملاحظات والنقطة الصغيرة اعتمادهم على السواقين ليسوا اصاحب لغة ولكن أخلاقهم عاليه وكل هذه بفضل الله ثم الأخت اسمي الاء شريف كانت النسقة في جميع حجزاتي",
            "comment_date": "8 months ago",
            "stars": 4
        },
        {
            "username": "Rashed Al hashem",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjWopb5NMSli0rd01WFSr4enoSai94zgd4Oyrne2zzR95-1JCM2q=w36-h36-p-rp-mo-br100",
            "user_info": "9 reviews",
            "comment": "شركة متميزة بصراحة ، تعامل راقي ومتفهم وخاصة أخت أميرة ما قصرت",
            "comment_date": "2 months ago",
            "stars": 5
        },
        {
            "username": "عبدالله ال مشتح",
            "profile_pic": "https://lh3.googleusercontent.com/a-/ALV-UjX3ed4jW1Vz-XE-hB2kHns1kxnkYdYRgLWL30DTBT53qL2Iwz69Zg=w36-h36-p-rp-mo-ba4-br100",
            "user_info": "Local Guide · 27 reviews · 96 photos",
            "comment": "الف شكر سافرت موسكو مع نضال ونوران وجداً خدمة مميزه",
            "comment_date": "a week ago",
            "stars": 5
        },
        {
            "username": "شادي ابن دلاش",
            "profile_pic": "https://i.postimg.cc/W3BwGXsY/59ab57aa-9448-4c66-b059-1abb9effed8a.jpg' border='0' alt='59ab57aa-9448-4c66-b059-1abb9effed8a",
            "user_info": "Local Guide · 8 reviews · 11 photos",
            "comment": "ثقة في الله من انجح الشركات في مجال السياحة",
            "comment_date": "1 day",
            "stars": 3
        }
    ];

    return (
        <section id="testimonials" className="container mx-auto px-4 py-8 overflow-hidden">
            <div className="mb-10 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-color)] mb-4">
                    {/* You might want to translate this title */}
                    آراء عملائنا
                </h2>
                <div className="w-24 h-1 bg-[var(--secondary-color)] mx-auto rounded-full"></div>
            </div>

            <div>{children}</div>

            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                navigation={{
                    nextEl: '.swiper-button-next-custom',
                    prevEl: '.swiper-button-prev-custom',
                }}
                pagination={{
                    clickable: true,
                    dynamicBullets: true,
                    el: '.swiper-pagination-custom',
                }}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                }}
                breakpoints={{
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                    },
                }}
                className="testimonials-swiper !pb-14 px-4"
            >
                {reviews.map((review, index) => (
                    <SwiperSlide key={index} className="!h-auto">
                        <Link
                            href={GOOGLE_MAPS_LINK}
                            target="_blank"
                            className="block h-full"
                        >
                            <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] transition-all duration-300 border border-gray-100 h-full flex flex-col group cursor-pointer relative overflow-hidden">
                                {/* Decorative Quote Icon */}
                                <div className="absolute top-6 left-6 text-[var(--secondary-color)] opacity-20 transform group-hover:scale-110 transition-transform duration-300">
                                    <Quote size={60} fill="currentColor" />
                                </div>

                                <div className="flex items-center gap-4 mb-6 relative z-10">
                                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[var(--secondary-color)] shadow-sm shrink-0">
                                        <Image
                                            src={review.profile_pic}
                                            alt={review.username}
                                            fill
                                            className="object-cover"
                                            sizes="56px"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[var(--primary-color)] text-lg line-clamp-1">
                                            {review.username}
                                        </h3>
                                        <div className="flex items-center gap-1 mt-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={14}
                                                    className={i < review.stars ? "text-[var(--secondary-color)]" : "text-gray-300"}
                                                    fill={i < review.stars ? "currentColor" : "none"}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="relative z-10 flex-grow">
                                    <p className="text-gray-600 leading-relaxed line-clamp-4 text-justify" dir="auto">
                                        &quot;{review.comment}&quot;
                                    </p>
                                </div>

                                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400 relative z-10">
                                    <span className="font-medium" dir="ltr">{review.comment_date}</span>
                                    <span className="flex items-center gap-1 text-[var(--primary-color)] font-medium group-hover:underline">
                                        Google Reviews
                                    </span>
                                </div>
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>

            <div>
                <Link href={GOOGLE_MAPS_LINK} className="text-center mt-16 block w-fit mx-auto">
                    <button aria-label={lang === "en" ? "Share your experience now" : "شاركنا رأيك الآن"} className="text-sm md:text-lg bg-[var(--primary-color)] text-white px-8 py-4 rounded-xl font-semibold hover:text-[var(--secondary-color)] hover:shadow-lg transition-all duration-300 flex items-center gap-2 mx-auto hover:scale-105 hover:-translate-y-5 cursor-pointer">
                        <Star size={24} />
                        {lang === "en"
                            ? "Share your experience now"
                            : "شاركنا رأيك الآن"}
                    </button>
                </Link>
            </div>
        </section>
    );
}
