import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BusFront,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Plug,
  Rows3,
  Snowflake,
  Tv,
} from 'lucide-react';

const BUSES = [
  {
    id: 'vip',
    name: 'باصات VIP',
    shortName: 'VIP',
    seats: '32 أو 33 مقعد',
    rows: '3 صفوف',
    models: 'مقاعد واسعة ومريحة جدًا',
    desc: 'تجربة سفر أكثر راحة، بمقاعد واسعة ومساحة أكبر بين الصفوف للرحلات الطويلة.',
   images: [
  'https://joharat-alasima.net/assets/11-Dxa_oz3D.png',
  'https://joharat-alasima.net/assets/2-BT_c2tRb.png',
  '/8-CkL__IBe%20(1).webp',
  '/19-C58U2lgT%20(1).webp',
],

  },
  {
    id: 'economy',
    name: 'الباصات الاقتصادية',
    shortName: 'الاقتصادية',
    seats: '50 مقعد',
    rows: '4 صفوف',
    models: 'موديلات 2026 / 2025',
    desc: 'خيار مريح واقتصادي، بمقاعد مريحة ومساحة مناسبة لرحلتك من الرياض إلى مكة.',
    images: [
      'https://joharat-alasima.net/assets/16-D_RX-Alt.png',
      'https://joharat-alasima.net/assets/3-B9k6kHyP.png',
      'https://joharat-alasima.net/assets/6-CWtK_tef.png',
      'https://joharat-alasima.net/assets/77-Ct1OlGTk.png',
    ],
  },
];

// تم حذف WiFi والضيافة/الوجبات من الخدمات
const SERVICES = [
  { icon: Rows3, text: 'مساحة أكبر بين المقاعد لراحة أفضل' },
  { icon: Tv, text: 'شاشات فردية ومحتوى ترفيهي متنوع' },
  { icon: Snowflake, text: 'تكييف مريح طوال الرحلة' },
  { icon: Plug, text: 'منافذ كهرباء وUSB للمقاعد' },
];

// فيديوهات صفحة تفاصيل كل باقة
// ratio = أبعاد الفيديو الأصلية، عشان يتعرض كامل من غير قص ومن غير حواف سوداء
const BUS_VIDEOS = {
  // VIP: داخل الباص فقط
  vip: [
    {
      src: '/bus-C5l1UpXn.mp4',
      poster: '/bus-inside-poster.jpg',
      label: 'داخل الباص',
      ratio: '9 / 16',
      portrait: true,
    },
  ],
  // الاقتصادية: الباص من الخارج
  economy: [
    {
      src: '/WhatsApp%20Video%202026-11-25%20at%2012.54.45%20AM.mp4',
      poster: '/bus-outside-poster.jpg',
      label: 'الباص من الخارج',
      ratio: '16 / 9',
      portrait: false,
    },
  ],
};

// الفيديو اللي شغال حاليًا بالسكرول (واحد بس في نفس الوقت)
let activeScrollVideo = null;

// فيديو بيشتغل لوحده (بدون صوت) لما يظهر في الشاشة، ويقف لما يخرج منها
function ScrollPlayVideo({ video }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting && entry.intersectionRatio >= 0.4;

        if (inView) {
          if (activeScrollVideo && activeScrollVideo !== el) {
            activeScrollVideo.pause();
          }
          activeScrollVideo = el;
          // المتصفح بيسمح بالتشغيل التلقائي بس لو الفيديو بدون صوت
          el.muted = true;
          el.play().catch(() => {});
        } else {
          el.pause();
          if (activeScrollVideo === el) activeScrollVideo = null;
        }
      },
      { threshold: [0, 0.4] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      el.pause();
      if (activeScrollVideo === el) activeScrollVideo = null;
    };
  }, [video.src]);

  return (
    <video
      ref={videoRef}
      src={video.src}
      poster={video.poster}
      aria-label={video.label}
      controls
      muted
      loop
      playsInline
      preload="auto"
      className="block h-full w-full object-contain"
    />
  );
}

// هل الشاشة لابتوب (1024px وطالع)؟
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

function BusVideos({ bus, row = false }) {
  const videos = BUS_VIDEOS[bus.id] ?? [];
  if (videos.length === 0) return null;

  return (
    <div
      data-bus-videos
      className="min-w-0 text-[#173b2e]"
    >
      <h2 className="mb-4 px-1 text-xl font-extrabold sm:mb-5 sm:text-2xl">
        فيديوهات الباص
      </h2>

      <div
        className={
          row
            ? 'flex flex-row items-start justify-center gap-6'
            : 'flex flex-col items-center gap-5 sm:gap-6'
        }
      >
        {videos.map((video) => {
          const [w, h] = video.ratio.split('/').map(Number);
          // على اللابتوب: العرض متناسب مع نسبة الفيديو، فالاتنين بنفس الارتفاع
          const aspect = w / h;

          return (
            <figure
              key={video.src}
              className={`m-0 min-w-0 ${
                row ? '' : video.portrait ? 'w-[min(100%,400px)]' : 'w-full'
              }`}
              style={row ? (videos.length === 1 ? { maxWidth: '760px', width: '100%' } : { flex: `${aspect} 1 0%` }) : undefined}
            >
              <div
                className="overflow-hidden rounded-2xl bg-[#103522] shadow-xl ring-1 ring-[#174b35]/20"
                style={{ aspectRatio: video.ratio }}
              >
                <ScrollPlayVideo video={video} />
              </div>
              <figcaption className="mt-2 text-center text-sm font-bold text-[#52675a]">
                {video.label}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

function BusSlider({ bus }) {
  const [index, setIndex] = useState(0);
  const photos = bus.images;

  useEffect(() => {
    if (photos.length < 2) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [photos.length]);

  function move(step) {
    setIndex((current) => (current + step + photos.length) % photos.length);
  }

  return (
    <div className="rounded-[2rem] border border-[#2b684b] bg-[#123c2b] p-3 shadow-xl">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#0c2d20]">
        <img
          src={photos[index]}
          alt={`${bus.name} - صورة ${index + 1}`}
          className="h-[270px] w-full object-cover sm:h-[440px]"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#071e16]/90 to-transparent p-5 pt-16 text-white">
          <div>
            <p className="text-sm text-[#bfe3cb]">صور الباص</p>
            <p className="mt-1 font-bold">{bus.name}</p>
          </div>
          <span className="rounded-full bg-[#103522]/90 px-3 py-1.5 text-sm">
            {index + 1} / {photos.length}
          </span>
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="الصورة السابقة"
              className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#123c2b]/90 text-white hover:bg-[#28744c]"
            >
              <ChevronRight />
            </button>

            <button
              type="button"
              onClick={() => move(1)}
              aria-label="الصورة التالية"
              className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#123c2b]/90 text-white hover:bg-[#28744c]"
            >
              <ChevronLeft />
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`اختيار الصورة ${i + 1}`}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-24 sm:w-36 ${
                i === index
                  ? 'border-[#83dda1] opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={photo}
                alt={`معاينة الصورة ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function BusDetails({ bus, onBack }) {
  const isDesktop = useIsDesktop();

  return (
    <main
      dir="rtl"
      className="w-full max-w-full overflow-x-hidden bg-[#f1f6f2] px-3 py-4 text-white sm:px-6 sm:py-8 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#174b35] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#103a29] sm:mb-6 sm:text-base"
        >
          <ArrowRight size={18} />
          العودة للباصات
        </button>

        {/* تعريف الباص يظهر أولًا على الموبايل */}
        <header className="mb-4 w-full min-w-0 rounded-2xl border border-[#174b35] bg-gradient-to-l from-[#205b3e] to-[#123d2b] p-5 shadow-lg sm:mb-6 sm:rounded-[2rem] sm:p-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#d9f2e0] px-3 py-1.5 text-sm font-bold text-[#175b36]">
            <BusFront size={16} />
            {bus.shortName}
          </span>

          <h1 className="mt-4 break-words text-2xl font-extrabold sm:text-3xl lg:text-4xl">
            {bus.name}
          </h1>
          <p className="mt-3 break-words text-sm leading-7 text-[#e0eee4] sm:text-base">
            {bus.desc}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {[bus.seats, bus.rows, bus.models].map((item) => (
              <span
                key={item}
                className="max-w-full break-words rounded-full bg-[#103522] px-3 py-2 text-xs text-[#e2eee5] sm:text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </header>

        <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(290px,0.8fr)]">
          <section className="min-w-0 space-y-4 sm:space-y-6">
            <BusSlider key={bus.id} bus={bus} />

            {!isDesktop && <BusVideos bus={bus} />}

            <div className="min-w-0 rounded-2xl border border-[#174b35] bg-[#174b35] p-4 sm:rounded-[2rem] sm:p-7">
              <h2 className="mb-4 text-xl font-extrabold sm:text-2xl">
                خدمات الرحلة
              </h2>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                {SERVICES.map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex min-w-0 items-center gap-3 rounded-xl border border-[#32664b] bg-[#103522] p-3 text-sm text-white sm:rounded-2xl"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#236543] text-[#a5edba]">
                      <Icon size={19} />
                    </span>
                    <span className="break-words">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <aside className="h-fit min-w-0 rounded-2xl border border-[#174b35] bg-[#174b35] p-5 shadow-lg sm:rounded-[2rem] sm:p-7">
            <h2 className="text-lg font-extrabold sm:text-xl">
              مميزات الباص
            </h2>

            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#e0eee4]">
              <li className="flex gap-2">
                <Check size={17} className="mt-1 shrink-0 text-[#9be5b2]" />
                مقاعد مريحة ومناسبة للرحلات الطويلة
              </li>
              <li className="flex gap-2">
                <Check size={17} className="mt-1 shrink-0 text-[#9be5b2]" />
                انطلاق من الرياض إلى مكة المكرمة والمدينة المنورة
              </li>
              <li className="flex gap-2">
                <Check size={17} className="mt-1 shrink-0 text-[#9be5b2]" />
                تنظيم ومتابعة للرحلة
              </li>
            </ul>

            <a
              href={`/booking?type=general&details=${encodeURIComponent(`استفسار عن ${bus.name}`)}`}
              className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2c9b5b] px-4 py-3 text-center text-sm font-bold text-white hover:bg-[#237d49] sm:rounded-2xl sm:text-base"
            >
              <MessageCircle size={19} />
              احجز هذا الباص
            </a>
          </aside>
        </div>

        {/* على اللابتوب: الفيديوهات بعرض الصفحة كلها جنب بعض وبنفس الارتفاع */}
        {isDesktop && (
          <div className="mt-6">
            <BusVideos bus={bus} row />
          </div>
        )}
      </div>
    </main>
  );
}

export default function Buses() {
  const location = useLocation();
  const [selectedBus, setSelectedBus] = useState(() => location.state?.selectedBus ?? null);

  function openBus(bus) {
    setSelectedBus(bus);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeBus() {
    setSelectedBus(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (selectedBus) {
    return <BusDetails bus={selectedBus} onBack={closeBus} />;
  }

  return (
    <section
      id="buses"
      dir="rtl"
      className="bg-[#f1f6f2] px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <span className="inline-flex rounded-full bg-[#dceee1] px-4 py-2 text-sm font-bold text-[#1d6741]">
            الباصات
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-[#173b2e] sm:text-4xl">
            اختار نوع المقعد المناسب
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-[#60776a]">
            نوفر خيارين واضحين: الاقتصادية بأربعة صفوف ومقاعد مريحة، وVIP بثلاثة
            صفوف ومقاعد واسعة ومريحة جدًا.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          {[...BUSES].reverse().map((bus) => (
            <article
              key={bus.id}
              className="group overflow-hidden rounded-[2rem] border border-[#174b35] bg-[#174b35] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden sm:h-72">
                <img
                  src={bus.images[0]}
                  alt={bus.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#123c2b]/95 px-4 py-2 text-sm font-bold text-white">
                  <BusFront size={16} />
                  {bus.shortName}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-extrabold text-white">
                  {bus.name}
                </h3>
                <p className="mt-3 leading-7 text-[#d2e4d7]">{bus.desc}</p>

                <div className="mt-5 flex flex-wrap gap-2 text-sm">
                  {[bus.seats, bus.rows, bus.models].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#103522] px-3 py-2 text-[#e2eee5]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openBus(bus)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2c9b5b] px-5 py-3.5 font-bold text-white transition hover:bg-[#237d49]"
                >
                  تفاصيل {bus.shortName}
                  <ArrowLeft size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}