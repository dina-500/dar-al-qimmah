import {
  FaArrowLeft,
  FaBalanceScale,
  FaBus,
  FaCheck,
  FaClipboardCheck,
  FaComments,
  FaHandHoldingHeart,
  FaHeadset,
  FaHotel,
} from 'react-icons/fa';

// الصورة لازم تكون في: public/images/
const ABOUT_IMAGE =
  '/800_63753ed59420a.avif';

const points = [
  'رحلات يومية منظّمة من الرياض إلى مكة المكرمة والمدينة المنورة .',
  'باقات VIP واقتصادية بخيارات إقامة مختلفة.',
  'فريق دعم يجيب على استفساراتك قبل الرحلة وأثناءها.',
];

const benefits = [
  {
    icon: FaHotel,
    title: 'إقامة قريبة',
    description: 'نختار فنادق قريبة من الحرم لتسهيل التنقل وأداء المناسك.',
  },
  {
    icon: FaBus,
    title: 'تنقل مريح',
    description: 'باصات حديثة ومواعيد منظمة بين الرياض ومكة المكرمة والمدينة المنورة ',
  },
  {
    icon: FaHandHoldingHeart,
    title: 'خدمة قريبة',
    description: 'فريق يتابع معك لتكون رحلتك أكثر راحة وطمأنينة.',
  },
  {
    icon: FaBalanceScale,
    title: 'أسعار واضحة',
    description: 'باقات واضحة دون رسوم مفاجئة أو إضافات غير مذكورة.',
  },
  {
    icon: FaComments,
    title: 'تواصل دائم',
    description: 'نجيب عن استفساراتك قبل الرحلة وأثناءها.',
  },
  {
    icon: FaClipboardCheck,
    title: 'دقة في التنظيم',
    description: 'برنامج واضح للرحلة ومتابعة للمواعيد والخدمات.',
  },
];

export default function About() {
  return (
    <>
      <section
        id="about"
        dir="rtl"
        className="bg-white py-16 font-[Tajawal] text-[#1f2421] transition-colors dark:bg-[#101a15] dark:text-[#f1f5f2] md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-10 lg:grid-cols-2 lg:gap-12">
          {/* الصورة */}
          <div className="relative h-[320px] overflow-hidden rounded-[2rem] shadow-2xl dark:shadow-black/50 sm:h-[420px] md:h-[560px]">
            <img
              src={ABOUT_IMAGE}
              alt="مئذنة مسجد"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/20 bg-[#174b35]/95 px-5 py-4 text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:px-6 sm:py-5">
              <p className="font-[Rakkas] text-2xl sm:text-3xl">
                +8 سنوات
              </p>
              <p className="mt-1 text-sm text-white/85">
                في خدمة ضيوف الرحمن وتنظيم رحلات العمرة
              </p>
            </div>
          </div>

          {/* النص */}
          <div>
            <div className="flex items-center gap-3 text-sm font-bold text-[#a8832a] dark:text-[#d4af4f]">
              <span className="h-px w-12 bg-[#a8832a] dark:bg-[#d4af4f]" />
              من نحن
            </div>

            <h1 className="mt-4 font-[Rakkas] text-3xl leading-[1.5] text-[#143a33] dark:text-white sm:text-4xl md:text-5xl">
              خبرة طويلة في خدمة ضيوف الرحمن
            </h1>

            <p className="mt-5 text-base leading-8 text-[#4b5a52] dark:text-white/75 sm:mt-6 sm:text-lg sm:leading-9">
              دار القمة لتنظيم رحلات العمرة، نعمل على تقديم تجربة روحانية مريحة
              ومنظّمة من لحظة التسجيل وحتى العودة بسلام. نختار الفنادق القريبة من
              الحرم، ونجهّز الباصات الحديثة، ونتابع كل تفاصيل الرحلة لتركز أنت على
              العبادة فقط.
            </p>

            <ul className="mt-6 space-y-4 sm:mt-8">
              {points.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-7 text-[#4b5a52] dark:text-white/75 sm:text-base"
                >
                  <FaCheck className="mt-1 shrink-0 text-[#1f6b55] dark:text-[#4fc29c]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="/packages"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#174b35] px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-[#236543] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4d3f] dark:bg-[#2c7a62] dark:hover:bg-[#35927a] sm:mt-10 sm:px-8 sm:py-4"
            >
              تعرّف على باقاتنا
              <FaArrowLeft />
            </a>
          </div>
        </div>
      </section>

      {/* لماذا دار القمة؟ */}
      <section
        id="why-us"
        dir="rtl"
        className="bg-[#eaf2ec] px-4 py-14 font-[Tajawal] dark:bg-[#14251b] sm:px-6 sm:py-18 md:px-10 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mb-8 text-right sm:mb-10">
            <div className="flex items-center gap-3 text-sm font-bold text-[#a8832a] dark:text-[#d4af4f]">
              <span className="h-px w-10 bg-[#a8832a] dark:bg-[#d4af4f]" />
              لماذا دار القمة؟
            </div>

            <h2 className="mt-3 font-[Rakkas] text-3xl text-[#143a33] dark:text-white sm:text-4xl">
              نلتزم بتفاصيل رحلتك
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-[#52675a] dark:text-white/75">
              نبني كل رحلة على أساس واضح من الخدمة والانتظام، ونضع راحتك في
              مقدمة أولوياتنا.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#174b35] bg-[#174b35] p-5 text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#205b3e] sm:rounded-3xl sm:p-6"
              >
                <span className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#236543] text-[#a5edba]">
                  <Icon size={22} />
                </span>

                <h3 className="text-lg font-extrabold">{title}</h3>
                <p className="mt-2 leading-7 text-[#d2e4d7]">
                  {description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#174b35] bg-[#174b35] p-5 text-white shadow-md sm:flex-row sm:items-center sm:justify-between sm:rounded-3xl sm:px-7">
            <div>
              <h3 className="text-lg font-extrabold">
                هل لديك سؤال قبل الحجز؟
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#d2e4d7]">
                فريقنا مستعد للإجابة عن استفساراتك حول الباقات والمواعيد والفنادق.
              </p>
            </div>

            <a
              href="/booking?type=general"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#2c9b5b] px-5 py-3 font-bold text-white transition hover:bg-[#237d49]"
            >
              <FaHeadset />
              أرسل طلبك من هنا
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
