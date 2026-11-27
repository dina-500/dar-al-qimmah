import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FaWhatsapp,
  FaXmark,
  FaChevronDown,
  FaCalendar,
} from "react-icons/fa6";

const WHATSAPP = "966541291120";

const HOTELS = [
  "فندق فوكو",
  "فندق فلسطين",
  "فندق موطن لمار",
  "فندق أم مكة من ميلينيوم",
  "فندق ضيافة الرجاء",
  "فندق قصر رزق",
];

const initialForm = {
  name: "",
  phone: "",
  program: "اقتصادي",
  people: "2",
  date: "",
  destination: "",
  hotel: "",
  days: "",
  details: "",
};

const inputClass =
  "w-full rounded-2xl border border-gray-100 bg-[#f5f5f5] px-5 py-4 text-right text-[#1a1a1a] placeholder:text-[#999] transition focus:border-[#1a4d3d] focus:outline-none focus:ring-2 focus:ring-[#1a4d3d]/10";

function formatDuration(value) {
  const days = Number(value);

  if (days === 1) return "يوم واحد";
  if (days === 2) return "يومان";
  if (days >= 3 && days <= 10) return `${days} أيام`;

  return `${days} يومًا`;
}

const labelClass =
  "mb-2 block text-right text-sm font-semibold text-[#1a1a1a]";

function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {required && <span className="mr-1 text-red-500">*</span>}
      </span>

      {children}

      {error && (
        <span className="mt-1.5 block text-right text-sm text-red-500">
          {error}
        </span>
      )}
    </label>
  );
}

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const nameRef = useRef(null);
  const closeTimer = useRef(null);

  const today = (() => {
    const date = new Date();
    const offset = date.getTimezoneOffset();
    return new Date(date.getTime() - offset * 60000)
      .toISOString()
      .split("T")[0];
  })();

  function openWith(program) {
    clearTimeout(closeTimer.current);

    setForm((prev) => ({
      ...prev,
      program:
        program === "VIP" || program === "اقتصادي"
          ? program
          : prev.program,
    }));

    setErrors({});
    setOpen(true);
  }

  useEffect(() => {
    const onClick = (event) => {
      const trigger = event.target.closest?.("[data-booking]");
      if (!trigger) return;

      event.preventDefault();
      openWith(trigger.getAttribute("data-booking"));
    };

    const onEvent = (event) => {
      openWith(event.detail?.program);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("open-booking", onEvent);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("open-booking", onEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const raf = requestAnimationFrame(() => setShown(true));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      nameRef.current?.focus();
    }, 300);

    const onKey = (event) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function close() {
    if (!open) return;

    setShown(false);
    clearTimeout(closeTimer.current);

    closeTimer.current = setTimeout(() => {
      setOpen(false);
    }, 300);
  }

  function update(key, value) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [key]: "",
    }));
  }

  function validate() {
    const err = {};

    if (form.name.trim().length < 3) {
      err.name = "من فضلك أدخل الاسم الكامل";
    }

    const phone = form.phone.replace(/[\s-]/g, "");

    if (!/^(05\d{8}|\+?9665\d{8})$/.test(phone)) {
      err.phone = "أدخل رقم جوال سعودي صحيح مثل 05xxxxxxxx";
    }

    const people = Number(form.people);

    if (!Number.isInteger(people) || people < 1 || people > 100) {
      err.people = "عدد المعتمرين يجب أن يكون من 1 إلى 100";
    }

    if (!form.destination) {
      err.destination = "اختار وجهة الرحلة";
    }

    if (!form.hotel) {
      err.hotel = "من فضلك اختار الفندق المناسب لك";
    }

    const days = Number(form.days);

    if (!Number.isInteger(days) || days < 1 || days > 30) {
      err.days = "اختاري مدة من يوم إلى 30 يومًا";
    }

    if (form.date && form.date < today) {
      err.date = "يرجى اختيار تاريخ صحيح";
    }

    return err;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const err = validate();
    setErrors(err);

    if (Object.values(err).some(Boolean)) return;

    const daysLabel = formatDuration(form.days);

    const lines = [
      "السلام عليكم، أرغب بحجز رحلة عمرة:",
      `الاسم: ${form.name.trim()}`,
      `الجوال: ${form.phone.trim()}`,
      `البرنامج: ${form.program}`,
      `عدد المعتمرين: ${form.people}`,
      `الوجهة: ${form.destination}`,
      `الفندق: ${form.hotel}`,
      `مدة الرحلة: ${daysLabel}`,
      "تشمل الرحلة: الباص والسكن",
      form.date && `تاريخ السفر: ${form.date}`,
      form.details.trim() && `ملاحظات إضافية: ${form.details.trim()}`,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");

    setForm(initialForm);
    setErrors({});
    close();
  }

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      <div
        onClick={close}
        className={`absolute inset-0 bg-[#10251e]/75 backdrop-blur-sm transition-opacity duration-300 ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-white p-5 shadow-2xl transition-all duration-300 sm:rounded-[2.5rem] sm:p-8 ${
          shown
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-5 scale-95 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={close}
          aria-label="إغلاق"
          className="absolute left-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-red-50 hover:text-red-500"
        >
          <FaXmark />
        </button>

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#1a4d3d]/10 text-2xl text-[#1a4d3d]">
            <FaCalendar />
          </div>

          <h2
            id="booking-title"
            className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl"
          >
            احجز رحلتك الآن
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
            املأ بياناتك وسنتواصل معك عبر واتساب لتأكيد تفاصيل الحجز.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <Field label="الاسم الكامل" required error={errors.name}>
            <input
              ref={nameRef}
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="أدخل اسمك الكريم"
              className={inputClass}
            />
          </Field>

          <Field label="رقم الجوال" required error={errors.phone}>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              placeholder="05xxxxxxxx"
              className={`${inputClass} text-left`}
            />
          </Field>

          <Field label="نوع البرنامج">
            <div className="relative">
              <select
                value={form.program}
                onChange={(event) => update("program", event.target.value)}
                className={`${inputClass} appearance-none`}
              >
                <option value="اقتصادي">اقتصادي</option>
                <option value="VIP">VIP</option>
              </select>

              <FaChevronDown className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </Field>

          <Field label="عدد المعتمرين" error={errors.people}>
            <input
              type="number"
              min="1"
              max="100"
              value={form.people}
              onChange={(event) => update("people", event.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="تاريخ السفر" error={errors.date}>
            <input
              type="date"
              min={today}
              value={form.date}
              onChange={(event) => update("date", event.target.value)}
              className={`${inputClass} text-right`}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="وجهة الرحلة" required error={errors.destination}>
              <div className="relative">
                <select
                  value={form.destination}
                  onChange={(event) =>
                    update("destination", event.target.value)
                  }
                  className={`${inputClass} appearance-none`}
                >
                  <option value="">اختار الوجهة</option>
                  <option value="مكة فقط">مكة فقط</option>
                  <option value="مكة والمدينة المنورة">
                    مكة والمدينة المنورة
                  </option>
                </select>

                <FaChevronDown className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
              </div>
            </Field>

            <Field label="مدة الرحلة بالأيام" required error={errors.days}>
              <input
                type="number"
                min="1"
                max="30"
                value={form.days}
                onChange={(event) => update("days", event.target.value)}
                placeholder="مثال: 5"
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="اختار الفندق المناسب لك" required error={errors.hotel}>
            <div className="relative">
              <select
                value={form.hotel}
                onChange={(event) => update("hotel", event.target.value)}
                className={`${inputClass} appearance-none`}
              >
                <option value="">اختار الفندق المناسب لك</option>

                {HOTELS.map((hotel) => (
                  <option key={hotel} value={hotel}>
                    {hotel}
                  </option>
                ))}
              </select>

              <FaChevronDown className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </Field>

          <div className="rounded-2xl border border-[#1a4d3d]/10 bg-[#1a4d3d]/5 px-5 py-4 text-right">
            <p className="font-semibold text-[#1a4d3d]">
              الرحلة تشمل الباص والسكن
            </p>
          </div>

          <Field label="تفاصيل إضافية">
            <textarea
              value={form.details}
              onChange={(event) => update("details", event.target.value)}
              placeholder="اكتبي أي طلب أو استفسار إضافي"
              className={`${inputClass} min-h-28 resize-y`}
            />
          </Field>

          <button
            type="submit"
            className="mt-4 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-base font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] hover:shadow-xl sm:text-lg"
          >
            <FaWhatsapp className="text-2xl" />
            أرسل طلب الحجز عبر واتساب
          </button>

          <p className="text-center text-xs leading-6 text-gray-500">
            سيفتح واتساب برسالة جاهزة؛ أرسلها لإتمام الطلب. سنرد عليك خلال
            دقيقة واحدة.
          </p>
        </form>
      </div>
    </div>,
    document.body
  );
}ها