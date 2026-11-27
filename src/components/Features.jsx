import { useEffect, useRef, useState } from "react";
import {
  FaHotel,
  FaBus,
  FaTags,
  FaClock,
  FaHeadset,
  FaShieldHeart,
} from "react-icons/fa6";

const features = [
  {
    icon: FaHotel,
    title: "فنادق قريبة من الحرم",
    text: "نختار إقامتك على مسافة مشي قريبة من الحرم لتؤدي مناسكك بسهولة وراحة.",
  },
  {
    icon: FaBus,
    title: "باصات VIP حديثة",
    text: "أسطول مكيّف ومريح مع سائقين محترفين وتنقل منظّم طوال الرحلة.",
  },
  {
    icon: FaTags,
    title: "أسعار تنافسية",
    text: "باقات متنوعة تناسب مختلف الميزانيات دون التضحية بجودة الخدمة.",
  },
  {
    icon: FaClock,
    title: "التزام تام بالمواعيد",
    text: "جدول رحلات واضح وانطلاق في المواعيد المحددة دون تأخير.",
  },
  {
    icon: FaHeadset,
    title: "إشراف ومتابعة مستمرة",
    text: "مشرف مرافق معك خلال الرحلة لمتابعة كل التفاصيل يوماً بيوم.",
  },
  {
    icon: FaShieldHeart,
    title: "تنظيم بأمان وطمأنينة",
    text: "ترتيبات كاملة تمنحك راحة البال لأداء المناسك بخضوع واطمئنان.",
  },
];

export default function Features() {
  const gridRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // الأنيميشن يشتغل مرة واحدة لما السيكشن يظهر في الشاشة
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      dir="rtl"
      className="bg-white pt-8 pb-12 font-[Tajawal] transition-colors dark:bg-[#101a15] md:pt-12 md:pb-16"
    >
      <div
        ref={gridRef}
        className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-3"
      >
        {features.map(({ icon: Icon, title, text }, i) => (
          <article
            key={title}
            style={{ transitionDelay: visible ? `${i * 90}ms` : "0ms" }}
            className={`group rounded-3xl border border-[#e3e8e5] bg-white p-5 shadow-[0_14px_36px_-18px_rgba(20,58,51,0.2)] transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#1f4d3f]/40 hover:shadow-[0_20px_40px_-16px_rgba(20,58,51,0.3)] motion-reduce:transition-none dark:border-white/10 dark:bg-[#16241d] dark:shadow-black/40 dark:hover:border-[#d4af4f]/40 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e6ebe8] text-lg text-[#1f4d3f] transition-colors duration-300 group-hover:bg-[#1f4d3f] group-hover:text-white dark:bg-white/10 dark:text-[#d4af4f] dark:group-hover:bg-[#d4af4f] dark:group-hover:text-[#101a15]">
              <Icon />
            </span>

            <h3 className="mt-3 font-[Rakkas] text-xl text-[#143a33] dark:text-white">
              {title}
            </h3>

            <p className="mt-1.5 text-sm leading-7 text-[#5b6b63] dark:text-white/70">
              {text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}