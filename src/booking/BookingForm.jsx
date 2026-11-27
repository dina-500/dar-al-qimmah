import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Send } from 'lucide-react';

const WHATSAPP = '966541291120';
const HOTELS = [
  'فندق فوكو',
  'فندق فلسطين',
  'فندق موطن لمار',
  'فندق أم مكة من ميلينيوم',
  'فندق ضيافة الرجاء',
  'فندق قصر رزق',
  'فندق هوليداي إن العزيزية',
  'فنادق مركزية - المدينة المنورة',
  'فنادق اقتصادية - المدينة المنورة',
];

const REQUEST_TYPES = [
  { value: 'vip', label: 'باقة عمرة VIP' },
  { value: 'economy', label: 'باقة عمرة اقتصادية' },
  { value: 'general', label: 'استفسار عام' },
];

function formatDuration(value) {
  const days = Number(value);

  if (days === 1) return 'يوم واحد';
  if (days === 2) return 'يومان';
  if (days >= 3 && days <= 10) return `${days} أيام`;

  return `${days} يومًا`;
}

// تحويل الأرقام العربية/الهندية (٠١٢٣...) لأرقام إنجليزية عشان التحقق يشتغل صح
function normalizeDigits(value) {
  return value
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
}

// التحقق من رقم الجوال: مطلوب، حروف مسموحة (أرقام + - ( ) ومسافات) بس، من 8 إلى 15 رقم
function validatePhone(rawPhone) {
  const phone = normalizeDigits(String(rawPhone || '')).trim();

  if (!phone) {
    return { valid: false, message: 'رقم الجوال مطلوب.', phone };
  }

  if (!/^\+?[\d\s\-()]+$/.test(phone)) {
    return {
      valid: false,
      message: 'رقم الجوال يجب أن يحتوي على أرقام فقط.',
      phone,
    };
  }

  const digits = phone.replace(/\D/g, '');

  if (digits.length < 8 || digits.length > 15) {
    return {
      valid: false,
      message: 'من فضلك أدخل رقم جوال صحيحًا (من 8 إلى 15 رقمًا).',
      phone,
    };
  }

  return { valid: true, message: '', phone };
}

export default function BookingForm() {
  const { search } = useLocation();
  const initialParams = new URLSearchParams(search);
  const initialHotel = initialParams.get('hotel');
  const initialType = initialParams.get('type');
  const initialDays = initialParams.get('days');

  const [requestType, setRequestType] = useState(() => {
    if (['vip', 'economy', 'general'].includes(initialType)) return initialType;
    return HOTELS.includes(initialHotel) ? 'general' : '';
  });
  const [selectedHotel, setSelectedHotel] = useState(() =>
    HOTELS.includes(initialHotel) ? initialHotel : ''
  );
  const [people, setPeople] = useState(1);
  const [days, setDays] = useState(() =>
    initialDays && /^\d{1,2}$/.test(initialDays) ? initialDays : ''
  );
  const [details, setDetails] = useState(() => initialParams.get('details') || '');
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);

  // لما الفورم يتبدل بشاشة التأكيد (أقصر) أو يرجع تاني، نثبّت السكرول على السكشن
  // عشان الصفحة متنزلش على الفوتر. مفيش سكرول أول ما الصفحة تفتح.
  const previousSubmitted = useRef(false);

  useEffect(() => {
    if (previousSubmitted.current === submitted) return;
    previousSubmitted.current = submitted;

    const id = requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
    return () => cancelAnimationFrame(id);
  }, [submitted]);

  const localToday = new Date();
  localToday.setMinutes(
    localToday.getMinutes() - localToday.getTimezoneOffset()
  );
  const minimumDate = localToday.toISOString().split('T')[0];

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#d5e2d9] bg-[#f8faf8] px-4 py-3 text-base leading-6 text-[#173b2e] outline-none transition placeholder:text-[#87988d] placeholder:font-normal focus:border-[#147a47] focus:bg-white focus:ring-4 focus:ring-[#147a47]/20';

  function resetForm(formElement) {
    formElement.reset();
    setRequestType('');
    setSelectedHotel('');
    setPeople(1);
    setDays('');
    setDetails('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const fullName = String(form.get('fullName') || '').trim();
    const phoneCheck = validatePhone(form.get('phone'));
    const phone = phoneCheck.phone;
    const peopleCount = Number(form.get('people'));
    const date = String(form.get('date') || '');
    const daysCount = Number(form.get('days'));
    const isUmrahPackage =
      requestType === 'vip' || requestType === 'economy';

    formElement.querySelectorAll('input, select, textarea').forEach((field) => {
      field.setCustomValidity('');
    });

    const validations = [
      {
        field: 'fullName',
        valid: fullName.length >= 3,
        message: 'الاسم لازم يكون 3 حروف على الأقل.',
      },
      {
        field: 'phone',
        valid: phoneCheck.valid,
        message: phoneCheck.message,
      },
      {
        field: 'requestType',
        valid: Boolean(requestType),
        message: 'من فضلك اختار نوع الطلب.',
      },
      {
        field: 'people',
        valid:
          Number.isInteger(peopleCount) &&
          peopleCount >= 1 &&
          peopleCount <= 100,
        message: 'عدد الأفراد يجب أن يكون من 1 إلى 100.',
      },
    ];

    if (isUmrahPackage) {
      validations.push(
        {
          field: 'destination',
          valid: Boolean(form.get('destination')),
          message: 'من فضلك اختار وجهة الرحلة.',
        },
        {
          field: 'hotel',
          valid: Boolean(form.get('hotel')),
          message: 'من فضلك اختار الفندق المناسب لك.',
        },
        {
          field: 'days',
          valid: Number.isInteger(daysCount) && daysCount >= 1 && daysCount <= 30,
          message: 'مدة الرحلة يجب أن تكون من يوم إلى 30 يومًا.',
        }
      );
    }

    if (date && date < minimumDate) {
      validations.push({
        field: 'date',
        valid: false,
        message: 'لا يمكن اختيار تاريخ مضى.',
      });
    }

    const firstError = validations.find((item) => !item.valid);

    if (firstError) {
      const field = formElement.elements.namedItem(firstError.field);
      field?.setCustomValidity(firstError.message);
      field?.reportValidity();
      return;
    }

    const selectedRequest = REQUEST_TYPES.find(
      (item) => item.value === requestType
    );
    const extraDetails = String(form.get('details') || '').trim();
    const daysLabel = formatDuration(form.get('days'));

    const message = [
      '*دار القمة*',
      requestType === 'general' ? '*طلب استفسار جديد*' : '*طلب حجز جديد*',
      'السلام عليكم ورحمة الله وبركاته',
      '',
      '*بيانات التواصل*',
      `الاسم: ${fullName}`,
      `رقم الجوال: ${phone}`,
      '',
      '*تفاصيل الرحلة*',
      `الباقة: ${selectedRequest?.label ?? ''}`,
      `عدد الأفراد: ${form.get('people') || 'غير محدد'}`,
      ...(isUmrahPackage
        ? [
            `الوجهة: ${form.get('destination')}`,
            `مدة الرحلة: ${daysLabel}`,
          ]
        : []),
      ...(form.get('hotel') ? [`الفندق: ${form.get('hotel')}`] : []),
      ...(date ? [`التاريخ المتوقع: ${date}`] : []),
      ...(extraDetails ? ['', '*ملاحظات إضافية*', extraDetails] : []),
      '',
      'نرجو التواصل معي لتأكيد التفاصيل.',
      'شكرًا لكم',
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    // فتح واتساب مباشرة. لو المتصفح منع النافذة الجديدة نفتحه في نفس الصفحة.
    const popup = window.open(url, '_blank');
    if (popup) {
      popup.opener = null;
    } else {
      window.location.href = url;
    }

    resetForm(formElement);
    setSubmitted(true);
  }

  const isPackage = requestType === 'vip' || requestType === 'economy';

  if (submitted) {
    return (
      <section
        ref={sectionRef}
        id="booking"
        dir="rtl"
        className="scroll-mt-28 bg-[#f1f6f2] px-4 py-8 sm:px-8 sm:py-12"
      >
        <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#c8dfcf] bg-white shadow-xl">
          <div className="bg-gradient-to-br from-[#205b3e] to-[#103522] px-6 py-9 text-center text-white sm:px-10 sm:py-12">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-white/20 bg-white/10 text-[#a5edba]">
              <CheckCircle2 size={40} />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
              تم تجهيز طلبك بنجاح
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#e0eee4] sm:text-base">
              سنتواصل معك خلال دقيقة إن شاء الله، شكرًا لثقتك بنا.
            </p>
          </div>

          <div className="flex justify-center p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#b8d0bf] px-6 py-3 font-bold text-[#174b35] transition hover:bg-[#f1f6f2]"
            >
              إرسال طلب آخر
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="booking"
      dir="rtl"
      className="scroll-mt-28 bg-[#f1f6f2] px-4 py-8 sm:px-8 sm:py-12"
    >
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#d7e4db] bg-white p-5 shadow-[0_18px_55px_rgba(26,72,49,0.10)] sm:rounded-[2rem] sm:p-8 lg:p-9">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-[#75d695] via-[#2c9b5b] to-[#174b35]" />

        <div className="mb-7">
          <h2 className="text-2xl font-extrabold leading-tight text-[#173b2e] sm:text-3xl">
            طلب الحجز أو الاستفسار
          </h2>

          <p className="mt-3 text-base leading-7 text-[#60776a]">
            يرجى ملء البيانات التالية، وسيتواصل فريقنا لتأكيد التفاصيل.
          </p>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2"
        >
          <label className="text-[15px] font-semibold leading-6 text-[#244c39]">
            الاسم الكامل <span className="text-red-600">*</span>
            <input
              className={inputClass}
              type="text"
              name="fullName"
              placeholder="اكتب اسمك"
              autoComplete="name"
              minLength={3}
              onChange={(event) => event.currentTarget.setCustomValidity('')}
              required
            />
          </label>

          <label className="text-[15px] font-semibold leading-6 text-[#244c39]">
            رقم الجوال <span className="text-red-600">*</span>
            <input
              className={inputClass}
              type="tel"
              name="phone"
              inputMode="tel"
              dir="ltr"
              maxLength={20}
              placeholder="+966 5X XXX XXXX"
              autoComplete="tel"
              onChange={(event) => event.currentTarget.setCustomValidity('')}
              required
            />
          </label>

          <label className="text-[15px] font-semibold leading-6 text-[#244c39] sm:col-span-2">
            الباقة أو نوع الطلب <span className="text-red-600">*</span>
            <span className="relative block">
              <select
                className={`${inputClass} appearance-none ${
                  requestType ? 'text-[#173b2e]' : 'text-[#84978b]'
                }`}
                name="requestType"
                value={requestType}
                onChange={(event) => setRequestType(event.target.value)}
                required
              >
                <option value="" disabled>
                  اختار نوع الطلب
                </option>

                {REQUEST_TYPES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#456452]"
              />
            </span>
          </label>

          {isPackage && (
            <div className="grid grid-cols-2 gap-3 sm:col-span-2 sm:gap-4">
              <label className="min-w-0 text-[15px] font-semibold leading-6 text-[#244c39]">
                وجهة الرحلة <span className="text-red-600">*</span>
                <span className="relative block">
                  <select
                    className={`${inputClass} appearance-none`}
                    name="destination"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      اختار الوجهة
                    </option>
                    <option value="مكة فقط">مكة فقط</option>
                    <option value="مكة والمدينة المنورة">
                      مكة والمدينة المنورة
                    </option>
                  </select>

                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#456452]"
                  />
                </span>
              </label>

              <label className="min-w-0 text-[15px] font-semibold leading-6 text-[#244c39]">
                مدة الرحلة بالأيام <span className="text-red-600">*</span>
                <input
                  className={inputClass}
                  type="number"
                  name="days"
                  min="1"
                  max="30"
                  placeholder="مثال: 5 أيام"
                  value={days}
                  onChange={(event) => setDays(event.target.value)}
                  required
                />
              </label>
            </div>
          )}

          <label className="text-[15px] font-semibold leading-6 text-[#244c39] sm:col-span-2">
            اختار الفندق المناسب لك{' '}
            {isPackage ? (
              <span className="text-red-600">*</span>
            ) : (
              <span className="font-normal text-[#84978b]">(اختياري)</span>
            )}

            <span className="relative block">
              <select
                name="hotel"
                value={selectedHotel}
                onChange={(event) => setSelectedHotel(event.target.value)}
                required={isPackage}
                className={`${inputClass} appearance-none ${
                  selectedHotel ? 'text-[#173b2e]' : 'text-[#84978b]'
                }`}
              >
                <option value="" disabled>
                  اختار الفندق
                </option>

                {HOTELS.map((hotel) => (
                  <option key={hotel} value={hotel}>
                    {hotel}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#456452]"
              />
            </span>
          </label>

          <div className="grid grid-cols-2 gap-3 sm:col-span-2 sm:gap-4">
            <label className="min-w-0 text-[15px] font-semibold leading-6 text-[#244c39]">
              عدد الأفراد <span className="text-red-600">*</span>

              <div className="mt-2 flex items-center overflow-hidden rounded-xl border border-[#cbded1] bg-[#f1f5f2]">
                <button
                  type="button"
                  aria-label="تقليل عدد الأفراد"
                  onClick={() =>
                    setPeople((current) => Math.max(1, Number(current) - 1))
                  }
                  className="grid h-12 w-12 place-items-center text-xl font-bold text-[#174b35] transition hover:bg-[#e2eee6]"
                >
                  −
                </button>

                <input
                  className="h-12 min-w-0 flex-1 bg-transparent text-center text-base font-semibold text-[#173b2e] outline-none"
                  type="number"
                  name="people"
                  min="1"
                  max="100"
                  value={people}
                  onChange={(event) => setPeople(event.target.value)}
                  required
                />

                <button
                  type="button"
                  aria-label="زيادة عدد الأفراد"
                  onClick={() =>
                    setPeople((current) => Math.min(100, Number(current) + 1))
                  }
                  className="grid h-12 w-12 place-items-center text-xl font-bold text-[#174b35] transition hover:bg-[#e2eee6]"
                >
                  +
                </button>
              </div>
            </label>

            <label className="min-w-0 text-[15px] font-semibold leading-6 text-[#244c39]">
              تاريخ الرحلة التقريبي
              <input
                className={`${inputClass} text-left`}
                type="date"
                name="date"
                min={minimumDate}
                lang="ar-SA"
                dir="ltr"
              />
            </label>
          </div>

          <label className="text-[15px] font-semibold leading-6 text-[#244c39] sm:col-span-2">
            تفاصيل إضافية
            <textarea
              className={`${inputClass} min-h-28 resize-y`}
              name="details"
              placeholder="اكتب أي متطلبات خاصة أو استفسارات"
              value={details}
              onChange={(event) => setDetails(event.target.value)}
            />
          </label>

          <button
            type="submit"
            className="booking-submit inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#123d2b] via-[#236c49] to-[#174b35] px-6 py-3.5 text-base font-extrabold text-white shadow-[0_12px_28px_rgba(23,75,53,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(23,75,53,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174b35] sm:col-span-2"
          >
            <Send size={17} />
            إرسال الطلب عبر واتساب
          </button>

          <p className="text-center text-xs leading-6 text-[#60776a] sm:col-span-2">
            سيفتح واتساب برسالة جاهزة، اضغط «إرسال» داخل واتساب لإتمام الطلب.
          </p>
        </form>
      </div>
    </section>
  );
}