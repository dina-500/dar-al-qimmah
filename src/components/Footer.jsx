import { FaPhone, FaLocationDot, FaClock, FaArrowUp, FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router-dom";
import logo from "../assets/chat_media_5e81f8d313dfc323.png";

const PHONE = { display: "0541291120", raw: "966541291120" };

const WHATSAPP_MESSAGE = "السلام عليكم، أرغب بالاستفسار عن رحلات العمرة";
const WHATSAPP_URL = `https://wa.me/${PHONE.raw}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const links = [
  { label: "الرئيسية", to: "/" },
  { label: "من نحن", to: "/about" },
  { label: "باقات العمرة", to: "/packages" },
  { label: "المواعيد", to: "/#schedule" },
  { label: "الفنادق", to: "/hotels" },
  { label: "الباصات", to: "/buses" },
];

const linkClass =
  "inline-block text-white/75 transition hover:-translate-x-1 hover:text-[#d4af4f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af4f]";

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden bg-[#17392e] font-[Tajawal] text-white dark:bg-[#0a120e]"
    >
      {/* نقط الخلفية */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(212,175,79,0.4) 1.2px, transparent 1.8px),
            radial-gradient(circle, rgba(255,255,255,0.16) 1px, transparent 1.6px)
          `,
          backgroundSize: "132px 132px, 33px 33px",
          backgroundPosition: "33px 33px, 0 0",
        }}
      />

      {/* خط ذهبي علوي */}
      <div className="relative h-1 bg-gradient-to-l from-transparent via-[#c9a54a] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1.2fr]">
          {/* العلامة */}
          <div>
            <Link to="/" className="flex items-center gap-4">
              <span className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-white p-1 shadow-lg ring-1 ring-[#d4af4f]/50">
                <img src={logo} alt="شعار دار القمة" className="h-full w-full rounded-xl object-contain" />
              </span>
              <div>
                <p className="font-[Rakkas] text-2xl leading-tight">دار القمة</p>
                <p className="text-sm text-white/70">لتنظيم رحلات العمرة من الرياض</p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm leading-8 text-white/75">
              نُيسّر لك رحلة العمرة بخدمات راقية وتنظيم متكامل من الرياض إلى مكة المكرمة
              والمدينة المنورة — فنادق قريبة من الحرمين وباصات حديثة وإشراف طوال الرحلة.
            </p>
          </div>

          {/* روابط سريعة */}
          <div>
            <h3 className="mb-5 text-lg font-bold">روابط سريعة</h3>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* تواصل معنا */}
          <div>
            <h3 className="mb-5 text-lg font-bold">تواصل معنا</h3>
            <ul className="space-y-3 text-white/75">
              <li>
                <a
                  href={`tel:+${PHONE.raw}`}
                  className="flex items-center gap-3 transition hover:text-[#d4af4f]"
                >
                  <FaPhone className="shrink-0 text-[#d4af4f]" />
                  <span dir="ltr">{PHONE.display}</span>
                </a>
              </li>
              <li>
                <Link
                  to="/booking"
                  className="flex items-center gap-3 transition hover:text-[#d4af4f]"
                >
                  <FaClock className="shrink-0 text-lg text-[#d4af4f]" />
                  نموذج الحجز
                </Link>
              </li>
            </ul>

            <Link
              to="/booking"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2c7a62] px-6 py-3 font-bold shadow-lg transition hover:bg-[#35927a]"
            >
              احجز الآن
            </Link>
          </div>

          {/* المقر والمواعيد */}
          <div>
            <h3 className="mb-5 text-lg font-bold">المقر والمواعيد</h3>
            <ul className="space-y-3 text-white/75">
              <li className="flex items-center gap-3">
                <FaLocationDot className="shrink-0 text-[#d4af4f]" />
                الرياض، المملكة العربية السعودية
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="shrink-0 text-[#d4af4f]" />
                يوميًا رحلات من 10 الصباح إلى 4 العصر
              </li>
            </ul>
            <p className="mt-3 text-white/60">طلب أو استفسار</p>

            {/* زر واتساب */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تواصل معنا عبر واتساب"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1f8f55] px-6 py-3 font-bold text-white shadow-lg transition hover:bg-[#187844] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <FaWhatsapp className="text-xl" />
              تواصل عبر واتساب
            </a>
          </div>
        </div>

        {/* الشريط السفلي */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/65 sm:flex-row">
          <p>© {new Date().getFullYear()} دار القمة. جميع الحقوق محفوظة.</p>
          <p>رحلة عمرة منظّمة من أول اتصال حتى العودة بسلام.</p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="العودة للأعلى"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:bg-[#d4af4f] hover:text-[#17392e]"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}