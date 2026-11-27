import { useEffect } from 'react';
import { BusFront, CalendarDays, Clock3, X } from 'lucide-react';

const ECONOMY_TIMES = [
  '10 صباحًا',
  '11 صباحًا',
  '12 ظهرًا',
  '1 ظهرًا',
  '2 ظهرًا',
  '3 عصرًا',
  '4 عصرًا',
];

export default function ScheduleModal({ open, onClose }) {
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
          from { opacity: 0; transform: translateY(24px) scale(.96); }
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
        className="schedule-modal relative isolate my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-[#a8c7b0]/40 bg-gradient-to-br from-[#205b3e] via-[#174b35] to-[#0b2b1d] p-5 text-white shadow-[0_28px_90px_rgba(4,24,15,0.48)] sm:rounded-[2rem] sm:p-8"
        style={{
          backgroundImage:
            'radial-gradient(circle at 8% 8%, rgba(212,175,79,.20), transparent 30%), radial-gradient(circle at 95% 100%, rgba(117,214,149,.16), transparent 34%), linear-gradient(135deg, #205b3e, #174b35 52%, #0b2b1d)',
        }}
      >
        <div className="relative z-10 flex items-start justify-between gap-4">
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

        <div className="relative z-10 mt-5 space-y-3 sm:mt-6 sm:space-y-4">
          <article className="rounded-2xl border border-white/15 bg-[#0b2b1d]/60 p-4 shadow-inner shadow-black/10 sm:p-5">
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

          <article className="rounded-2xl border border-white/15 bg-[#0b2b1d]/60 p-4 shadow-inner shadow-black/10 sm:p-5">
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

        <p className="relative z-10 mt-4 text-xs leading-6 text-[#d2e4d7] sm:mt-5">
          تأكد من توفر المقاعد والموعد عند الحجز.
        </p>
      </section>
    </div>
  );
}
