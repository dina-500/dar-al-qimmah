import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  Utensils,
  Wifi,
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
  '8-CkL__IBe.webp',
  '19-C58U2lgT.webp',
],
  },
  {
    id: 'economy',
    name: 'الباصات الاقتصادية',
    shortName: 'الاقتصادية',
    seats: '50 مقعد',
    rows: '4 صفوف',
    models: 'موديلات 2026 / 2025',
    desc: 'خيار مريح واقتصادي، بمقاعد مريحة ومساحة مناسبة لرحلتك من الرياض إلى مكة المكرمة والمدينة المنورة.',
    // صورة كارت الاقتصادية (الصفحة الرئيسية) - الصورة الجديدة في فولدر public
    cardImage: '/c788a510-7416-40f7-96ae-9ef71806435c.png',
    images: [
      'https://joharat-alasima.net/assets/16-D_RX-Alt.png',
      'https://joharat-alasima.net/assets/3-B9k6kHyP.png',
      'https://joharat-alasima.net/assets/6-CWtK_tef.png',
      'https://joharat-alasima.net/assets/77-Ct1OlGTk.png',
    ],
  },
];

const SERVICES = [
  { icon: Rows3, text: 'مساحة أكبر بين المقاعد لراحة أفضل' },
  { icon: Tv, text: 'شاشات فردية ومحتوى ترفيهي متنوع' },
  { icon: Wifi, text: 'WiFi مجاني' },
  { icon: Snowflake, text: 'تكييف مريح طوال الرحلة' },
  { icon: Utensils, text: 'ضيافة ومشروبات ووجبات خفيفة' },
  { icon: Plug, text: 'منافذ كهرباء وUSB للمقاعد' },
];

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
    <div className="min-w-0 overflow-hidden rounded-2xl border border-[#2b684b] bg-[#123c2b] p-2 shadow-xl sm:rounded-[2rem] sm:p-3">
      <div className="relative overflow-hidden rounded-xl bg-[#0c2d20] sm:rounded-[1.5rem]">
        <img
          src={photos[index]}
          alt={`${bus.name} - صورة ${index + 1}`}
          className="h-[220px] w-full object-cover sm:h-[340px] lg:h-[440px]"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#071e16]/90 to-transparent p-3 pt-14 text-white sm:p-5 sm:pt-16">
          <div>
            <p className="text-xs text-[#bfe3cb] sm:text-sm">صور الباص</p>
            <p className="mt-1 text-sm font-bold sm:text-base">{bus.name}</p>
          </div>
          <span className="rounded-full bg-[#103522]/90 px-2.5 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-sm">
            {index + 1} / {photos.length}
          </span>
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="الصورة السابقة"
              className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-[#123c2b]/90 text-white hover:bg-[#28744c] sm:right-4 sm:h-11 sm:w-11"
            >
              <ChevronRight size={20} />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="الصورة التالية"
              className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-[#123c2b]/90 text-white hover:bg-[#28744c] sm:left-4 sm:h-11 sm:w-11"
            >
              <ChevronLeft size={20} />
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1 sm:mt-3 sm:gap-3">
          {photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`اختيار الصورة ${i + 1}`}
              className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-24 sm:w-36 sm:rounded-xl ${
                i === index
                  ? 'border-[#83dda1] opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={photo}
                alt={`معاينة الصورة ${i + 1}`}
                className="block h-auto w-full"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function BusDetails({ bus, onBack }) {

  return (
    <main
      id="bus-details"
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
            <h2 className="text-lg font-extrabold sm:text-xl">مميزات الباص</h2>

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

            <Link
              to={`/booking?type=general&details=${encodeURIComponent(`استفسار عن ${bus.name}`)}`}
              className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2c9b5b] px-4 py-3 text-center text-sm font-bold text-white hover:bg-[#237d49] sm:rounded-2xl sm:text-base"
            >
              <MessageCircle size={19} />
              احجز هذا الباص
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}


// فيديو الكارت: VIP فقط (الفيديو الأزرق). الاقتصادية بتعرض صورة.
const CARD_VIDEOS = {
  vip: '/WhatsApp%20Video%202026-11-17%20at%2012.38.48%20AM.mp4',
};

let activeScrollVideo = null;

function ScrollVideo({ bus }) {
  const videoRef = useRef(null);
  const src = CARD_VIDEOS[bus.id];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.isIntersecting && entry.intersectionRatio >= 0.4;

      if (inView) {
        if (activeScrollVideo && activeScrollVideo !== video) {
          activeScrollVideo.pause();
        }
        activeScrollVideo = video;
        video.play().catch(() => {
          video.muted = true;
          video.play().catch(() => {});
        });
      } else if (activeScrollVideo === video) {
        video.pause();
        activeScrollVideo = null;
      }
    }, { threshold: [0, 0.4] });

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
      if (activeScrollVideo === video) activeScrollVideo = null;
    };
  }, [bus.id]);

  return (
    <video
      ref={videoRef}
      src={src}
      aria-label={`فيديو ${bus.name}`}
      controls
      playsInline
      preload="auto"
      className="absolute inset-0 block h-full w-full object-cover object-center"
    />
  );
}

export default function BusPackages() {
  const [selectedBus, setSelectedBus] = useState(null);
  const navigate = useNavigate();

  function openBus(bus) {
    navigate('/buses', { state: { selectedBus: bus } });
  }

  function closeBus() {
    setSelectedBus(null);

    setTimeout(() => {
      document
        .getElementById('buses')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  if (selectedBus) {
    return <BusDetails bus={selectedBus} onBack={closeBus} />;
  }

  return (
    <section
      id="buses"
      dir="rtl"
      className="overflow-x-hidden bg-[#f1f6f2] px-3 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 text-right sm:mb-10">
          <span className="text-sm font-bold text-[#9a792b]">الباقات</span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#173b2e] sm:text-4xl">
            باصات مريحة وآمنة من الرياض إلى مكة والمدينة
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#60776a] sm:text-base">
            نوفر باصات حديثة ومكيّفة تضمن لك رحلة مريحة وآمنة، مع انطلاق منتظم
            وإشراف كامل خلال الطريق.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {BUSES.map((bus) => {
            return (
              <article
                key={bus.id}
                className="group min-w-0 overflow-hidden rounded-2xl border border-[#174b35] bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
              >
                <div className="relative h-[min(68svh,520px)] overflow-hidden sm:h-[440px] md:h-[min(82vh,680px)]">
                  {CARD_VIDEOS[bus.id] ? (
                    <ScrollVideo bus={bus} />
                  ) : (
                    <img
                      src={bus.cardImage ?? bus.images[0]}
                      alt={bus.name}
                      loading="lazy"
                      className="absolute inset-0 block h-full w-full object-cover object-center"
                    />
                  )}
                  <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-2 rounded-full bg-[#174b35]/95 px-3 py-2 text-xs font-bold text-white sm:right-4 sm:px-4 sm:text-sm">
                    <BusFront size={16} />
                    {bus.shortName}
                  </span>
                </div>

                <div className="p-3 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-[#173b2e] sm:text-2xl">
                      {bus.name}
                    </h3>
                    <span className="rounded-full bg-[#eaf2ec] px-3 py-1.5 text-xs font-bold text-[#174b35]">
                      {bus.seats}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[#60776a]">
                    {bus.desc}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm text-[#52675a]">
                    {[bus.rows, bus.models, 'انطلاق منظم من الرياض'].map(
                      (item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            size={16}
                            className="mt-1 shrink-0 text-[#28744c]"
                          />
                          <span>{item}</span>
                        </li>
                      )
                    )}
                  </ul>

                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#e0e9e3] pt-3">
                    <button
                      type="button"
                      onClick={() => openBus(bus)}
                      className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full bg-[#174b35] px-2 py-2 text-xs font-bold text-white transition hover:bg-[#236543]"
                    >
                      عرض تفاصيل الباقة
                      <ArrowLeft size={16} />
                    </button>

                    <Link
                      to={`/booking?type=general&details=${encodeURIComponent(`استفسار عن ${bus.name}`)}`}
                      className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full border border-[#b8d0bf] px-2 py-2 text-xs font-bold text-[#174b35] transition hover:bg-[#eaf2ec]"
                    >
                      <MessageCircle size={16} />
                      احجز من هنا
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}