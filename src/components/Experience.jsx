import { FaArrowLeft, FaCheck } from 'react-icons/fa';

const IMAGE = '/pexels-yasirgurbuz-12607981.jpg';

const points = [
 'رحلات يومية منظمة من الرياض إلى مكة المكرمة والمدينة المنورة.',
  'باقات VIP واقتصادية بخيارات إقامة مختلفة.',
  'فريق دعم يتابع معك قبل الرحلة وأثناءها.',
];

export default function Experience() {
  return (
    <section
      id="experience"
      dir="rtl"
      className="bg-[#f1f6f2] px-4 py-12 font-[Tajawal] text-[#173b2e] sm:px-8 sm:py-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative h-[330px] overflow-hidden rounded-[2rem] shadow-xl sm:h-[450px] lg:h-[520px]">
          <img
            src={IMAGE}
            alt="مئذنة مسجد"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/20 bg-[#174b35]/90 p-4 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
            <h3 className="text-2xl font-extrabold sm:text-3xl">+8 سنوات</h3>
            <p className="mt-1 text-sm text-white/85">
              في خدمة ضيوف الرحمن وتنظيم رحلات العمرة
            </p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 text-sm font-bold text-[#9a792b]">
            <span className="h-px w-10 bg-[#b79439]" />
            خبرتنا
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-relaxed text-[#143a33] sm:text-4xl lg:text-5xl">
            خبرة طويلة في خدمة ضيوف الرحمن
          </h2>

          <p className="mt-5 text-base leading-8 text-[#60776a] sm:text-lg">
            دار القمة لتنظيم رحلات العمرة. نعمل على تقديم تجربة روحانية مريحة
            ومنظمة من لحظة التسجيل وحتى العودة بسلام. نختار الفنادق القريبة من
            الحرم، ونجهز الباصات الحديثة، ونتابع تفاصيل الرحلة لتتفرغ للعبادة.
          </p>

          <ul className="mt-6 space-y-4">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 leading-7 text-[#40574a]"
              >
                <FaCheck className="mt-1 shrink-0 text-[#28744c]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <a
            href="/about"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#174b35] px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-[#236543] sm:px-8 sm:py-4"
          >
            تعرف على دار القمة
            <FaArrowLeft />
          </a>
        </div>
      </div>
    </section>
  );
}
