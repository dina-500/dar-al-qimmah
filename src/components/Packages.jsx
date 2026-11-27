import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  BusFront,
  CalendarCheck,
  CalendarDays,
  CheckCheck,
  Clock3,
  Gem,
  PhoneCall,
  Sparkles,
  X,
} from 'lucide-react';

const ECONOMY_TIMES = [
  '10 صباحًا',
  '11 صباحًا',
  '12 ظهرًا',
  '1 ظهرًا',
  '2 ظهرًا',
  '3 عصرًا',
  '4 عصرًا',
];

const FEATURES = [
  'سكن فاخر على مسافة قريبة من الحرم',
  'حافلات حديثة ومجهزة بالتكييف لتنقل مريح',
  'برنامج منظم يضمن الراحة والانضباط في المواعيد',
  'متابعة يومية لسير الرحلة لراحتك الكاملة',
];

const PACKAGES = [
  {
    id: 'vip-10',
    type: 'vip',
    days: '10 أيام',
    title: 'عمرة VIP المميزة',
    desc: 'رحلة عمرة راقية تغطي احتياجاتك لتؤدي مناسكك بيسر وطمأنينة.',
    tags: ['الإقامة في مكة', 'حافلات 3 صفوف', 'فنادق خمس نجوم'],
    image: '/pexels-esima-110687073-40812750.jpg',
  },
  {
    id: 'eco-3',
    type: 'eco',
    days: '3 أيام',
    title: 'عمرة بباقة اقتصادية',
    desc: 'رحلة مرتبة بعناية تقدم الخدمات وتوفر الراحة خلال أداء المناسك.',
    tags: ['الإقامة في مكة', 'حافلات مكيّفة', 'فنادق 3 إلى 4 نجوم'],
    image: '/pexels-sevval-pirincci-997526-30779540.jpg',
  },
  {
    id: 'vip-7',
    type: 'vip',
    days: '7 أيام',
    title: 'عمرة VIP المميزة',
    desc: 'رحلة عمرة راقية تغطي احتياجاتك لتؤدي مناسكك بيسر وطمأنينة.',
    tags: ['الإقامة في مكة', 'حافلات 3 صفوف', 'فنادق خمس نجوم'],
    image: '/pexels-yasirgurbuz-12808985.jpg',
  },
  {
    id: 'eco-5',
    type: 'eco',
    days: '5 أيام',
    title: 'عمرة بباقة اقتصادية',
    desc: 'رحلة مرتبة بعناية تقدم الخدمات وتوفر الراحة خلال أداء المناسك.',
    tags: ['الإقامة في مكة', 'حافلات مكيّفة', 'فنادق 3 إلى 4 نجوم'],
    image: '/pexels-aamirnazir-13582799.jpg',
  },
];

const INCLUDES = [
  'حجز السكن في فندق قريب من الحرم',
  'حافلة مكيّفة ذهابًا وإيابًا بين الرياض ومكة',
  'مرافق مسؤول يتابع الرحلة',
  'ترتيب المواعيد وتسهيل التنقل',
  'تواصل مباشر عبر الهاتف والواتساب',
];

function ScheduleModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <style>{`
        @keyframes schedulePop {
          from { opacity: 0; transform: translateY(22px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .schedule-modal {
          animation: schedulePop 350ms ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .schedule-modal { animation: none; }
        }
      `}</style>

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="schedule-title"
        dir="rtl"
        className="schedule-modal my-auto w-full max-w-xl rounded-3xl border border-[#53836a] bg-gradient-to-br from-[#205b3e] to-[#103522] p-5 text-white shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-sm font-bold text-[#a5edba]">
              مواعيد الرحلات
            </span>
            <h2
              id="schedule-title"
              className="mt-2 text-2xl font-extrabold sm:text-3xl"
            >
              اختار موعد رحلتك
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة المواعيد"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <article className="rounded-2xl border border-white/15 bg-[#0d2d20]/70 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2c7049] text-[#b9edc8]">
                <BusFront size={20} />
              </span>
              <div>
                <h3 className="font-extrabold">رحلات VIP</h3>
                <p className="mt-1 text-sm text-[#d2e4d7]">
                  الاثنين والخميس من كل أسبوع
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {['الاثنين', 'الخميس'].map((day) => (
                <span
                  key={day}
                  className="inline-flex items-center gap-2 rounded-full bg-[#174b35] px-4 py-2 text-sm font-semibold"
                >
                  <CalendarDays size={15} className="text-[#a5edba]" />
                  {day}
                </span>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-white/15 bg-[#0d2d20]/70 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2c7049] text-[#b9edc8]">
                <BusFront size={20} />
              </span>
              <div>
                <h3 className="font-extrabold">الرحلات الاقتصادية</h3>
                <p className="mt-1 text-sm leading-6 text-[#d2e4d7]">
                  يوميًا من 10 صباحًا إلى 4 عصرًا، رحلة كل ساعة
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {ECONOMY_TIMES.map((time) => (
                <span
                  key={time}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#174b35] px-3 py-2 text-xs font-semibold"
                >
                  <Clock3 size={13} className="text-[#a5edba]" />
                  {time}
                </span>
              ))}
            </div>
          </article>
        </div>

        <p className="mt-5 text-xs leading-6 text-[#d2e4d7]">
          تأكد من توفر المقاعد والموعد عند الحجز.
        </p>
      </section>
    </div>
  );
}

export default function Packages() {
  const [scheduleOpen, setScheduleOpen] = useState(false);

  return (
    <section
      id="packages"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#0f2a20] via-[#17382b] to-[#0f2a20] px-3 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#a8842c]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#2d5a47]/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <style>{`
          @keyframes hotelLinkGlow {
            0%, 100% { box-shadow: 0 0 0 0 rgba(212, 178, 90, .15); }
            50% { box-shadow: 0 0 0 7px rgba(212, 178, 90, 0); }
          }
          .hotel-link-glow {
            animation: hotelLinkGlow 2.4s ease-in-out infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .hotel-link-glow { animation: none; }
          }
        `}</style>

        <div className="mb-5 flex justify-start">
          <Link
            to="/hotels"
            className="hotel-link-glow inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d4b25a]/60 bg-[#1c4333] px-5 py-2.5 text-sm font-bold text-[#f0d27c] transition hover:-translate-y-0.5 hover:bg-[#285840]"
          >
            عرض جميع الفنادق
            <ArrowLeft size={16} />
          </Link>
        </div>

        <header className="mb-8 text-right sm:mb-10">
          <span className="text-sm font-semibold text-[#d4b25a]">
            باقات العمرة المتنوعة
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            اختر ما يناسب ميزانيتك
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
            رحلات يومية من الرياض بباقات متنوعة تناسب احتياجاتك وميزانيتك.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg) => {
            const isVip = pkg.type === 'vip';

            return (
              <article
                key={pkg.id}
                className={`group flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-[#1c4333] shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1 ${
                  isVip ? 'border-[#d4b25a]/70' : 'border-white/10'
                }`}
              >
                {/* الصورة تمتد بعرض الكارت */}
                <div className="relative h-48 w-full overflow-hidden bg-[#103522] sm:h-56">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                    }}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c4333]/70 via-transparent to-black/10" />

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

                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                    <CalendarDays size={13} className="text-[#d4b25a]" />
                    {pkg.days}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h2 className="mb-2 text-lg font-bold text-white">
                    {pkg.title}
                  </h2>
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

                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#d4b25a]">
                    <Sparkles size={15} />
                    ما يميّز الباقة
                  </h3>

                  <ul className="mb-6 flex flex-col gap-3">
                    {FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13px] leading-6 text-gray-200"
                      >
                        <BadgeCheck
                          size={16}
                          className="mt-1 shrink-0 text-[#d4b25a]"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-white/10 pt-4">
                    <a
                      href={`/booking?type=${pkg.type === 'vip' ? 'vip' : 'economy'}&days=${encodeURIComponent(pkg.days.replace(' أيام', ''))}&details=${encodeURIComponent(pkg.title)}`}
                      className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#d4b25a] px-4 py-3 text-sm font-bold text-[#17382b] shadow-lg transition hover:bg-[#e3c470]"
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

        <div className="mt-10 grid items-start gap-5 lg:mt-14 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-[#1c4333] p-5 shadow-xl sm:p-7">
            <span className="flex items-center gap-3 text-sm font-semibold text-[#d4b25a]">
              <CalendarDays size={17} />
              مواعيد الرحلات
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              جدول تحرك رحلات العمرة
            </h2>
            <p className="mt-2 text-sm leading-7 text-gray-300">
              اعرف مواعيد رحلات VIP والاقتصادية قبل اختيار الباقة.
            </p>
            <button
              type="button"
              onClick={() => setScheduleOpen(true)}
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#d4b25a] px-5 py-3 font-bold text-[#17382b] transition hover:-translate-y-0.5 hover:bg-[#e3c470]"
            >
              <Clock3 size={17} />
              عرض مواعيد الرحلات
            </button>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-[#1c4333] p-5 shadow-xl sm:p-7">
            <h2 className="mb-5 text-xl font-bold text-white">
              ماذا تتضمن رحلتك؟
            </h2>
            <ul className="mb-6 flex flex-col gap-3">
              {INCLUDES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-gray-200"
                >
                  <CheckCheck
                    size={16}
                    className="mt-1 shrink-0 text-[#d4b25a]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="/booking?type=general&details=استفسار عن المقاعد المتاحة"
              className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#d4b25a] px-5 py-3 font-bold text-[#17382b] transition hover:bg-[#e3c470]"
            >
              <PhoneCall size={17} />
              استفسر عن المقاعد من هنا
            </a>
          </aside>
        </div>
      </div>

      <ScheduleModal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
      />
    </section>
  );
}
