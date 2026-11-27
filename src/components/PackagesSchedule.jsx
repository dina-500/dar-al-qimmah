import {
  CalendarDays,
  Gem,
  Sparkles,
  BadgeCheck,
  CalendarCheck,
  PhoneCall,
  CheckCheck,
} from 'lucide-react';

const FEATURES = [
  'سكن فاخر على مسافة قريبة من الحرم',
  'حافلات VIP حديثة ومجهزة بالتكييف لتنقل مريح',
  'برنامج مُدار باحترافية يضمن لك الراحة والانضباط في المواعيد',
  'متابعة يومية لسير الرحلة لراحتك الكاملة',
];

const PACKAGES = [
  {
    id: 'vip-10',
    type: 'vip',
    days: '10 أيام',
    title: 'عمرة VIP المميزة',
    desc: 'رحلة عمرة راقية تغطي كل احتياجاتك لتؤدي مناسكك بيسر وطمأنينة',
    tags: ['الإقامة في مكة', 'حافلات بـ 3 صفوف', 'فنادق خمس نجوم'],
    image: '/packages/vip-10.jpg',
  },
  {
    id: 'eco-3',
    type: 'eco',
    days: '3 أيام',
    title: 'عمرة بباقة اقتصادية',
    desc: 'رحلة مرتبة بعناية تقدم لك كل الخدمات وتوفر راحة المعتمرين خلال أداء المناسك',
    tags: ['الإقامة في مكة', 'حافلات مكيّفة', 'فنادق من 3 إلى 4 نجوم'],
    image: '/packages/eco-3.jpg',
  },
  {
    id: 'vip-7',
    type: 'vip',
    days: '7 أيام',
    title: 'عمرة VIP المميزة',
    desc: 'رحلة عمرة راقية تغطي كل احتياجاتك لتؤدي مناسكك بيسر وطمأنينة',
    tags: ['الإقامة في مكة', 'حافلات بـ 3 صفوف', 'فنادق خمس نجوم'],
    image: '/packages/vip-7.jpg',
  },
  {
    id: 'eco-5',
    type: 'eco',
    days: '5 أيام',
    title: 'عمرة بباقة اقتصادية',
    desc: 'رحلة مرتبة بعناية تقدم لك كل الخدمات وتوفر راحة المعتمرين خلال أداء المناسك',
    tags: ['الإقامة في مكة', 'حافلات مكيّفة', 'فنادق من 3 إلى 4 نجوم'],
    image: '/packages/eco-5.jpg',
  },
];

const SCHEDULE = [
  { pkg: 'VIP', depart: 'الإثنين', ret: 'الأربعاء', duration: '7 أيام' },
  { pkg: 'VIP', depart: 'الخميس', ret: 'السبت', duration: '7 أيام' },
  { pkg: 'اقتصادية', depart: 'كل يوم', ret: 'يختلف حسب الباقة', duration: '3 أيام' },
];

const INCLUDES = [
  'حجز السكن في فندق قريب من الحرم',
  'حافلة مكيّفة ذهابًا وإيابًا بين الرياض ومكة',
  'مرافق مسؤول يتابع الرحلة من أولها لآخرها',
  'ترتيب المواعيد وتسهيل التنقل بين الفندق والحرم',
  'تواصل مباشر معنا عبر الهاتف والواتساب',
];

export default function Packages() {
  return (
    <section
      id="packages"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#0f2a20] via-[#17382b] to-[#0f2a20] px-6 pb-24 pt-20"
    >
      {/* زخرفة خفيفة في الخلفية */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#a8842c]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#2d5a47]/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* ============ العنوان ============ */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-3 inline-flex items-center gap-3 text-sm font-semibold text-[#d4b25a] before:h-px before:w-10 before:bg-[#d4b25a] after:h-px after:w-10 after:bg-[#d4b25a]">
            باقاتنا
          </span>

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            خيارات عمرة لكل الاحتياجات
          </h2>

          <p className="mt-4 text-xl font-bold text-[#d4b25a] md:text-3xl">
            اختر الباقة الأنسب لميزانيتك
          </p>

          <p className="mt-4 leading-8 text-gray-300">
            صمّمنا باقات العمرة بعناية لتناسب احتياجاتك الروحانية وإمكانياتك المادية،
            مع رحلات يومية من الرياض بأسعار مناسبة.
          </p>
        </div>

        {/* ============ الـ 4 باقات (صف واحد) ============ */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((pkg) => {
            const isVip = pkg.type === 'vip';

            return (
              <article
                key={pkg.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-[#1c4333] shadow-2xl shadow-black/30 transition duration-300 hover:-translate-y-2 ${
                  isVip ? 'border-[#d4b25a]/70' : 'border-white/10'
                }`}
              >
                {/* الصورة */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c4333] via-transparent to-black/20" />

                  {/* بادج النوع */}
                  <span
                    className={`absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-lg ${
                      isVip
                        ? 'bg-[#d4b25a] text-[#17382b]'
                        : 'bg-white text-[#17382b]'
                    }`}
                  >
                    {isVip ? (
                      <>
                        VIP <Gem size={13} />
                      </>
                    ) : (
                      'اقتصادية'
                    )}
                  </span>

                  {/* بادج الأيام */}
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                    <CalendarDays size={13} className="text-[#d4b25a]" />
                    {pkg.days}
                  </span>
                </div>

                {/* المحتوى */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-2 text-lg font-bold text-white">
                    {pkg.title}
                  </h3>

                  <p className="mb-4 text-sm leading-7 text-gray-300">
                    {pkg.desc}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-2">
                    {pkg.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#d4b25a]">
                    <Sparkles size={15} />
                    ما يميّز الباقة
                  </h4>

                  <ul className="mb-6 flex flex-col gap-3">
                    {FEATURES.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-[13px] leading-6 text-gray-200"
                      >
                        <BadgeCheck
                          size={16}
                          className="mt-1 shrink-0 text-[#d4b25a]"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-white/10 pt-5">
                    <a
                      href={`/booking?type=${pkg.type === 'vip' ? 'vip' : 'economy'}&days=${encodeURIComponent(pkg.days.replace(' أيام', ''))}&details=${encodeURIComponent(pkg.title)}`}
                      className="flex items-center justify-center gap-2 rounded-full bg-[#d4b25a] px-5 py-3.5 font-bold text-[#17382b] shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-[#e3c470]"
                    >
                      <CalendarCheck size={18} />
                      احجز الباقة الآن
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ============ الاتنين اللي تحت: الجدول + ما تشمله الرحلة ============ */}
        <div className="mt-20 grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">

          {/* الجدول (يمين) */}
          <div>
            <span className="mb-2 flex items-center gap-3 text-sm font-semibold text-[#d4b25a] after:h-px after:w-12 after:bg-[#d4b25a]">
              مواعيد الرحلات
            </span>

            <h2 className="mb-7 text-3xl font-bold text-white md:text-4xl">
              جدول تحرك رحلات العمرة
            </h2>

            <div className="overflow-x-auto rounded-[20px] border border-white/10 bg-[#1c4333] shadow-2xl shadow-black/30">
              <table className="w-full text-right">
                <thead className="bg-[#0f2a20] text-[#d4b25a]">
                  <tr>
                    {[
                      'نوع الباقة',
                      'موعد التحرك من الرياض',
                      'موعد الرجوع من مكة',
                      'عدد الأيام',
                    ].map((h) => (
                      <th
                        key={h}
                        className="whitespace-nowrap px-6 py-4 text-sm font-bold"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SCHEDULE.map((row, i) => (
                    <tr key={i} className="border-t border-white/10">
                      <td className="whitespace-nowrap px-6 py-[18px] text-sm font-bold text-white">
                        {row.pkg}
                      </td>
                      <td className="whitespace-nowrap px-6 py-[18px] text-sm text-gray-300">
                        {row.depart}
                      </td>
                      <td className="whitespace-nowrap px-6 py-[18px] text-sm text-gray-300">
                        {row.ret}
                      </td>
                      <td className="whitespace-nowrap px-6 py-[18px] text-sm text-gray-300">
                        {row.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              المواعيد عرضة للتغيير بحسب المقاعد المتاحة، ونؤكد لك الموعد النهائي بعد إتمام الحجز.
            </p>
          </div>

          {/* كارت ما تشمله الرحلة (شمال) */}
          <aside className="rounded-3xl border border-white/10 bg-[#1c4333] p-8 shadow-2xl shadow-black/30">
            <h3 className="mb-6 text-xl font-bold text-white">
              ماذا تتضمن رحلتك
            </h3>

            <ul className="mb-7 flex flex-col gap-3.5">
              {INCLUDES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-gray-200"
                >
                  <CheckCheck size={16} className="shrink-0 text-[#d4b25a]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="/booking?type=general&details=استفسار عن المقاعد المتاحة"
              className="flex items-center justify-center gap-2 rounded-full bg-[#d4b25a] px-5 py-4 font-bold text-[#17382b] shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-[#e3c470]"
            >
              <PhoneCall size={17} />
              <span>استفسر عن المقاعد من هنا</span>
            </a>
          </aside>

        </div>
      </div>
    </section>
  );
}
