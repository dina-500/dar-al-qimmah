import {
  FaMosque,
  FaPhoneAlt,
  FaHotel,
  FaBus,
  FaUserShield,
  FaWhatsapp,
  FaCalendarCheck,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PHONE = '966541291120';
const HERO_IMAGE = '/hero-mosque.jpg';
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${encodeURIComponent(
  'السلام عليكم، أرغب في الاستفسار عن برامج العمرة'
)}`;

const features = [
  {
    icon: FaHotel,
    title: 'فنادق مختارة',
    text: 'قريبة من الحرمين وبأسعار مناسبة',
  },
  {
    icon: FaBus,
    title: 'مواصلات مريحة',
    text: 'باصات حديثة ومكيّفة',
  },
  {
    icon: FaUserShield,
    title: 'متابعة مستمرة',
    text: 'فريقنا معك حتى عودتك',
  },
];

export default function Hero() {
  return (
    <section
      dir="rtl"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#143a33] font-[Tajawal] text-white"
    >
      {/* صورة الخلفية */}
      <img
        src={HERO_IMAGE}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#0f4a40]/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-16 md:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-sm backdrop-blur-sm">
            <FaMosque className="text-lg" />
            دار القمة لتنظيم الرحلات
          </span>

          <h1 className="mt-6 font-[Rakkas] text-4xl leading-[1.5] sm:text-5xl md:text-6xl">
           عمرةٌ ميسّرةٌ... من الرياض إلى مَكَّةَ المكرمةِ
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-9 text-white/85 md:text-lg">
            برامج عمرة متكاملة وحجوزات فنادق مختارة بعناية في مكة المكرمة والمدينة المنورة،
            لتتفرّغ أنت للعبادة ونتولّى نحن كل التفاصيل.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-3 rounded-full bg-[#d4af4f] px-8 py-4 font-bold text-[#143a33] shadow-lg transition hover:bg-[#e0c070] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaCalendarCheck />
              ابدأ الحجز
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#2c7a62] px-8 py-4 font-bold shadow-lg transition hover:bg-[#35927a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaWhatsapp className="text-xl" />
              تواصل عبر الواتساب
            </a>

            <a
              href={`tel:+${PHONE}`}
              className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 py-4 font-bold shadow-lg backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaPhoneAlt />
              اتصل بنا
            </a>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md"
            >
              <Icon className="text-xl text-[#d4af4f]" />
              <h3 className="mt-1 text-lg font-bold">{title}</h3>
              <p className="text-sm text-white/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}