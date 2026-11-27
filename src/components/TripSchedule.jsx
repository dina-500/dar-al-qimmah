import { BusFront, CalendarDays, Clock3 } from 'lucide-react';

const ECONOMY_TIMES = [
  '10 صباحًا',
  '11 صباحًا',
  '12 ظهرًا',
  '1 ظهرًا',
  '2 ظهرًا',
  '3 عصرًا',
  '4 عصرًا',
];

export default function TripSchedule() {
  return (
    <section
      id="schedule"
      dir="rtl"
      className="overflow-hidden bg-[#f1f6f2] px-4 py-12 sm:px-8 sm:py-16"
    >
      <style>{`
        @keyframes scheduleEnter {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .schedule-enter {
          animation: scheduleEnter 650ms ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .schedule-enter { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl">
        <header className="schedule-enter mb-8 text-right sm:mb-10">
          <span className="text-sm font-bold text-[#9a792b]">مواعيد الرحلات</span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#173b2e] sm:text-4xl">
            اختار موعد انطلاق رحلتك
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#60776a] sm:text-base">
            مواعيد واضحة لرحلات VIP والرحلات الاقتصادية من الرياض.
          </p>
        </header>

        {/* جدول اللابتوب */}
        <div
          className="schedule-enter hidden overflow-hidden rounded-3xl border border-[#d7e4db] bg-white shadow-lg md:block"
          style={{ animationDelay: '120ms' }}
        >
          <table className="w-full text-right">
            <thead className="bg-[#174b35] text-white">
              <tr>
                <th className="px-6 py-5 font-bold">نوع الرحلة</th>
                <th className="px-6 py-5 font-bold">مواعيد الانطلاق</th>
                <th className="px-6 py-5 font-bold">التكرار</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t border-[#e0e9e3] text-[#40574a] transition hover:bg-[#f5f9f6]">
                <td className="px-6 py-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#e4f0e7] px-4 py-2 font-bold text-[#174b35]">
                    <BusFront size={17} />
                    VIP
                  </span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex flex-wrap gap-2">
                    {['الاثنين', 'الخميس'].map((day) => (
                      <span
                        key={day}
                        className="rounded-full bg-[#174b35] px-4 py-2 text-sm font-semibold text-white"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-6 text-sm">مرتان كل أسبوع</td>
              </tr>

              <tr className="border-t border-[#e0e9e3] text-[#40574a] transition hover:bg-[#f5f9f6]">
                <td className="px-6 py-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#e4f0e7] px-4 py-2 font-bold text-[#174b35]">
                    <BusFront size={17} />
                    الاقتصادية
                  </span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex flex-wrap gap-2">
                    {ECONOMY_TIMES.map((time) => (
                      <span
                        key={time}
                        className="rounded-full bg-[#edf4ef] px-3 py-2 text-xs font-semibold text-[#245b3d]"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-6 text-sm">يوميًا، رحلة كل ساعة</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* بطاقات الموبايل */}
        <div className="grid gap-4 md:hidden">
          <article
            className="schedule-enter rounded-2xl border border-[#174b35] bg-[#174b35] p-5 text-white shadow-lg"
            style={{ animationDelay: '120ms' }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#236543] text-[#a5edba]">
                <BusFront size={21} />
              </span>
              <div>
                <h3 className="font-extrabold">رحلات VIP</h3>
                <p className="mt-1 text-sm text-[#d2e4d7]">مرتان كل أسبوع</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {['الاثنين', 'الخميس'].map((day) => (
                <span
                  key={day}
                  className="inline-flex items-center gap-2 rounded-full bg-[#103522] px-4 py-2 text-sm font-semibold text-white"
                >
                  <CalendarDays size={15} className="text-[#a5edba]" />
                  {day}
                </span>
              ))}
            </div>
          </article>

          <article
            className="schedule-enter rounded-2xl border border-[#174b35] bg-[#174b35] p-5 text-white shadow-lg"
            style={{ animationDelay: '240ms' }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#236543] text-[#a5edba]">
                <BusFront size={21} />
              </span>
              <div>
                <h3 className="font-extrabold">الرحلات الاقتصادية</h3>
                <p className="mt-1 text-sm text-[#d2e4d7]">
                  يوميًا، رحلة كل ساعة
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {ECONOMY_TIMES.map((time) => (
                <span
                  key={time}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#103522] px-3 py-2 text-xs font-semibold text-white"
                >
                  <Clock3 size={13} className="text-[#a5edba]" />
                  {time}
                </span>
              ))}
            </div>
          </article>
        </div>

        <p className="mt-4 text-xs leading-6 text-[#60776a]">
          تُؤكَّد المواعيد وتوفر المقاعد عند الحجز.
        </p>
      </div>
    </section>
  );
}
