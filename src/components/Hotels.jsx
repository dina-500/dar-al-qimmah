import { useEffect, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BedDouble, BusFront, Check, ChevronLeft,
  ChevronRight, Clock3, Dumbbell, MapPin, MessageCircle, ParkingCircle, Phone,
  Snowflake, Sparkles, Star, Tv, Utensils, WashingMachine, Waves, Wifi,
} from 'lucide-react';

const WHATSAPP = '966541291120';
const STREET = 'شارع إبراهيم الخليل';

const HOTELS = [
  {
    id: 'voco',
    name: 'فندق فوكو',
    rating: '5 نجوم',
    walk: '12 دقيقة',
    distance: '1200 متر',
    desc: 'فندق عصري راقٍ بمرافق متكاملة وموقع مميز قريب من الحرم، يضم مطعمًا ويوفر خدمة توصيل مجانية.',
    images: [
      '/480212714.jpg',
      '/481687878.jpg',
      '/584802250.jpg',
      '/481687878%20(1).jpg',
      '/481686691.jpg',
      '/480212616.jpg',
      '/427126327.jpg',
      '/480212515.jpg',
      '/427126274.jpg',
      '/481756046.jpg',
      '/445584612.jpg',
      '/466867732.jpg',
      '/468466712.jpg',
      '/468466719.jpg',
      '/468466707.jpg',
      '/426352043.jpg',
      '/524663940.jpg',
      '/524663938.jpg',
      '/524663931.jpg',
      '/426352039.jpg',
      '/469243306.jpg',
    ],
    features: ['توصيل مجاني إلى الحرم', 'مطعم وخيارات طعام متنوعة', 'استقبال على مدار الساعة'],
    amenities: [
      { icon: Wifi, label: 'إنترنت مجاني' },
      { icon: Utensils, label: 'مطعم' },
      { icon: BusFront, label: 'نقل للحرم' },
      { icon: Snowflake, label: 'تكييف' },
      { icon: ParkingCircle, label: 'موقف سيارات' },
      { icon: Tv, label: 'تلفاز' },
    ],
  },
  {
    id: 'palestine',
    name: 'فندق فلسطين',
    rating: '5 نجوم',
    walk: '7 دقايق',
    distance: '400 إلى 500 متر',
    desc: 'سكن مريح يناسب العائلات بغرف مجهزة وإنترنت مجاني ووسيلة نقل ميسّرة إلى الحرم.',
    images: [
      '/palestine.jpg',
      '/598038769%20(1).jpg',
      '/283966244.jpg',
      '/490718402.jpg',
      '/598053972.jpg',
      '/598038782.jpg',
      '/493525663.jpg',
      '/228571715.jpg',
      '/283966307.jpg',
      '/493527185.jpg',
      '/598038802.jpg',
      '/598038792.jpg',
      '/598038780.jpg',
      '/598053978.jpg',
      '/603035199.jpg',
      '/816623189.jpg',
      '/598038799.jpg',
      '/283941999.jpg',
      '/816620455.jpg',
    ],
    features: ['غرف مناسبة للعائلات', 'إنترنت مجاني', 'نقل ميسّر إلى الحرم'],
    amenities: [
      { icon: Wifi, label: 'إنترنت مجاني' },
      { icon: Utensils, label: 'مطعم' },
      { icon: BusFront, label: 'نقل للحرم' },
      { icon: Snowflake, label: 'تكييف' },
      { icon: Tv, label: 'تلفاز' },
    ],
  },
  {
    id: 'umm-makkah',
    name: 'فندق أم مكة من ميلينيوم',
    rating: '5 نجوم',
    walk: '17 دقيقة',
    distance: '700 متر',
    desc: 'فندق أنيق بالقرب من الحرم، غرفه مريحة ومكيّفة مع إنترنت واستقبال يعمل طوال اليوم.',
    images: [
      '/925625878.jpg',
      '/umm-makkah.jpg',
      '/926483956.jpg',
      '/926026349.jpg',
      '/925626431.jpg',
      '/925626429.jpg',
      '/925626434.jpg',
      '/925626127.jpg',
      '/925626125.jpg',
      '/925626129.jpg',
      '/925625993%20(1).jpg',
      '/925625866.jpg',
      '/925625883.jpg',
      '/925625870.jpg',
      '/925625872.jpg',
      '/925625871.jpg',
      '/925625873.jpg',
      '/925625882.jpg',
      '/925625469.jpg',
      '/925625474.jpg',
      '/925624956.jpg',
      '/500218900.jpg',
      '/925624948.jpg',
      '/925625880.jpg',
      '/500243565.jpg',
      '/494801671.jpg',
    ],
    features: ['استقبال يعمل طوال اليوم', 'غرف مكيّفة', 'إنترنت مجاني'],
    amenities: [
      { icon: Wifi, label: 'إنترنت مجاني' },
      { icon: Snowflake, label: 'تكييف' },
      { icon: Clock3, label: 'استقبال 24 ساعة' },
      { icon: Utensils, label: 'مطعم' },
      { icon: Tv, label: 'تلفاز' },
    ],
  },
  {
    id: 'mawtin-lamar',
    name: 'فندق موطن لمار',
    rating: '3 نجوم',
    walk: '15 دقيقة',
    distance: '700 متر',
    desc: 'فندق بمرافق حديثة وموقع مناسب، مع خدمة نقل مجانية إلى الحرم.',
    images: [
      '/mawtin-lamar.jpg',
      '/454429085%20(1).jpg',
      '/486744163.jpg',
      '/454427560.jpg',
      '/484236608.jpg',
      '/454427974.jpg',
      '/454429085%20(2).jpg',
      '/486744163%20(1).jpg',
    ],
    features: ['خدمة نقل مجانية', 'مرافق حديثة', 'استقبال على مدار الساعة'],
    amenities: [
      { icon: Wifi, label: 'إنترنت مجاني' },
      { icon: Utensils, label: 'مطعم' },
      { icon: BusFront, label: 'نقل للحرم' },
      { icon: Snowflake, label: 'تكييف' },
      { icon: Sparkles, label: 'خدمة غرف' },
    ],
  },
  {
    id: 'qasr-rizq',
    name: 'فندق قصر رزق',
    rating: '4 نجوم',
    walk: '15 دقيقة',
    distance: '600 متر',
    desc: 'فندق قريب من الحرم بغرف مكيّفة ونظافة يومية ومرافق تجمع بين الراحة والرفاهية.',
    images: [
      '/qasr-rizq.jpg',
      '/738786417.jpg',
      '/738787416.jpg',
      '/738790403.jpg',
      '/533520885%20(1).jpg',
      '/533520296.jpg',
      '/738789110.jpg',
      '/547237238.jpg',
      '/738786730.jpg',
      '/533520286.jpg',
      '/533520289.jpg',
      '/745842720.jpg',
      '/743461213.jpg',
      '/738791967.jpg',
      '/738788838.jpg',
      '/533520886.jpg',
      '/745843197.jpg',
      '/547237279.jpg',
      '/738786568.jpg',
      '/738786959.jpg',
      '/738786977.jpg',
      '/738787090.jpg',
      '/738787367.jpg',
      '/738787353.jpg',
      '/738788008.jpg',
      '/738790629.jpg',
      '/745843314.jpg',
    ],
    features: ['تنظيف يومي', 'غرف مكيّفة', 'قريب من الحرم'],
    amenities: [
      { icon: Sparkles, label: 'تنظيف يومي' },
      { icon: Snowflake, label: 'تكييف' },
      { icon: Utensils, label: 'مطعم' },
      { icon: Wifi, label: 'إنترنت مجاني' },
      { icon: Tv, label: 'تلفاز' },
    ],
  },
  {
    id: 'diyafat-alraja',
    name: 'فندق ضيافة الرجاء',
    rating: '3 نجوم',
    walk: '7 دقايق',
    distance: '400 إلى 500 متر',
    desc: 'غرف واسعة ومجهزة، واستقبال متواصل على مدار الساعة، في موقع مناسب للوصول إلى الحرم.',
    images: [
      '/diyafat-alraja.jpg',
      '/493746100.jpg',
      '/493746157.jpg',
      '/237233595.jpg',
      '/274254534.jpg',
      '/237231990.jpg',
      '/493752796.jpg',
      '/493752780.jpg',
      '/493757408.jpg',
      '/493750111.jpg',
      '/493746425.jpg',
      '/274257023.jpg',
      '/493746584.jpg',
      '/493746494.jpg',
      '/274257029.jpg',
      '/493746667.jpg',
    ],
    features: ['غرف واسعة', 'استقبال 24 ساعة', 'موقع مناسب'],
    amenities: [
      { icon: Tv, label: 'تلفاز' },
      { icon: Utensils, label: 'مطعم' },
      { icon: Clock3, label: 'استقبال 24 ساعة' },
      { icon: Wifi, label: 'إنترنت مجاني' },
      { icon: WashingMachine, label: 'خدمة غسيل' },
    ],
  },
  {
    id: 'holiday-inn-aziziyah',
    name: 'فندق هوليداي إن العزيزية',
    rating: '5 نجوم',
    street: 'العزيزية',
    walk: '48 دقيقة',
    distance: '4 كم',
    desc: 'فندق مريح يناسب العائلات والمعتمرين، يضم غرفًا عائلية ومطعمًا ومسبحًا داخليًا ومركزًا للياقة البدنية، مع توصيل مجاني ٢٤ ساعة من وإلى الحرم ومواقف سيارات مجانية وواي فاي مجاني.',
    images: [
      '/142851924.jpg',
      '/143531377.jpg',
      '/192867062.jpg',
      '/285237669.jpg',
      '/143800303.jpg',
      '/142791442.jpg',
      '/142834012.jpg',
      '/192867334.jpg',
      '/142789835.jpg',
      '/143540049.jpg',
      '/142810128.jpg',
      '/143539960.jpg',
      '/531931103.jpg',
      '/142793314.jpg',
      '/142832921.jpg',
      '/285237785.jpg',
      '/192869877.jpg',
      '/143800535.jpg',
      '/143550276.jpg',
      '/cba5a893-a0c6-47da-9ce0-e9288a47be83.png',
      '/be7f2f7d-eb7b-4c63-8a87-5aa78632ad1f.png',
      '/09c2359d-12ba-40d0-a01f-3cb6039d165f.png',
      '/bbb5a1ce-15bc-4a7d-8033-8cd8e3c1f10a.png',
      '/07bb061d-f2f6-467e-a674-95734dcdfab9.png',
      '/fdc53a9e-7985-4836-b131-65dd9a974fa2.png',
      '/40972fd0-2435-459e-ad4e-3d8777280475.png',
      '/d0fbd70f-74a6-4453-b011-7eff8b175cb3.png',
    ],
    features: [
      'توصيل مجاني ٢٤ ساعة من وإلى الحرم',
      'بوفيه إفطار يومي',
      'خدمة غرف على مدار الساعة',
      'منطقة عافية (ساونا وجاكوزي)',
      'مواقف سيارات مجانية',
    ],
    amenities: [
      { icon: BusFront, label: 'نقل مجاني 24 ساعة' },
      { icon: Wifi, label: 'إنترنت مجاني' },
      { icon: ParkingCircle, label: 'موقف سيارات مجاني' },
      { icon: Utensils, label: 'مطعم' },
      { icon: Waves, label: 'مسبح داخلي' },
      { icon: Dumbbell, label: 'مركز لياقة' },
      { icon: Clock3, label: 'استقبال 24 ساعة' },
    ],
  },
];

function PhotoSlider({ hotel }) {
  const [index, setIndex] = useState(0);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const photos = hotel.images;

  useEffect(() => {
    if (showAllPhotos || photos.length < 2) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [photos.length, showAllPhotos]);

  function move(step) {
    setIndex((current) => (current + step + photos.length) % photos.length);
  }

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-[2rem] border border-[#2c674c] bg-[#103728] p-3 shadow-xl">
      <div className="relative min-w-0 overflow-hidden rounded-[1.5rem] bg-[#0a281d]">
        <img
          src={photos[index]}
          alt={`${hotel.name} - صورة ${index + 1}`}
          className="block h-[280px] w-full max-w-full object-cover sm:h-[460px]"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#071e16]/90 via-[#071e16]/30 to-transparent p-5 pt-20 text-white">
          <div>
            <button
              type="button"
              onClick={() => setShowAllPhotos((open) => !open)}
              className="text-sm text-[#c0e2ca] underline underline-offset-4 md:hidden"
            >
              {showAllPhotos ? 'إخفاء الصور' : 'صور الفندق'}
            </button>
            <p className="hidden text-sm text-[#c0e2ca] md:block">صور الفندق</p>
            <p className="mt-1 font-bold">{hotel.name}</p>
          </div>

          <span dir="ltr" className="rounded-full border border-white/20 bg-[#103728]/90 px-3 py-1.5 text-sm">
            {index + 1} / {photos.length}
          </span>
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="الصورة السابقة"
              className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-[#103728]/90 text-white transition hover:bg-[#24774e]"
            >
              <ChevronRight />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="الصورة التالية"
              className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-[#103728]/90 text-white transition hover:bg-[#24774e]"
            >
              <ChevronLeft />
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div className="mt-3 flex min-w-0 max-w-full gap-3 overflow-x-auto pb-1">
          {photos.map((photo, i) => (
            <button
              key={`${photo}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`اختيار الصورة ${i + 1}`}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-24 sm:w-36 ${
                i === index
                  ? 'border-[#73d69a] opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={photo}
                alt={`معاينة الصورة ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {showAllPhotos && (
        <div className="mt-4 space-y-4 md:hidden">
          {photos.map((photo, i) => (
            <figure key={`${photo}-full-${i}`}>
              <img
                src={photo}
                alt={`${hotel.name} - صورة ${i + 1}`}
                loading="lazy"
                className="max-h-[80vh] w-full rounded-2xl bg-[#0a281d] object-contain"
              />
              <figcaption className="mt-1 text-center text-sm text-[#c0e2ca]">
                {i + 1} من {photos.length}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

function HotelDetails({ hotel, onBack }) {
  const bookingUrl = `/?hotel=${encodeURIComponent(hotel.name)}#booking`;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f1f6f2] px-4 py-8 text-white sm:px-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#b8d0bf] bg-[#174b35] px-4 py-2.5 font-semibold text-white transition hover:bg-[#103a29]"
        >
          <ArrowRight size={18} />
          العودة للفنادق
        </button>

        <div className="grid min-w-0 gap-7 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
          <section className="min-w-0">
            <PhotoSlider key={hotel.id} hotel={hotel} />

            <div className="mt-6 rounded-[2rem] border border-[#174b35] bg-[#174b35] p-6 text-white shadow-lg sm:p-8">
              <span className="text-sm font-bold text-[#9be5b2]">
                اكتشف المكان
              </span>
              <h2 className="mb-3 mt-2 text-2xl font-extrabold">
                عن {hotel.name}
              </h2>
              <p className="leading-8 text-[#e0eee4]">{hotel.desc}</p>

              <h3 className="mb-4 mt-8 text-lg font-bold">
                المرافق والخدمات
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {hotel.amenities.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-2xl border border-[#32664b] bg-[#103522] p-3 text-sm text-white"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#236543] text-[#a5edba]">
                      <Icon size={18} />
                    </span>
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-[2rem] border border-[#174b35] bg-gradient-to-b from-[#205b3e] to-[#123d2b] p-6 text-white shadow-xl sm:p-7">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#d9f2e0] px-3 py-1.5 text-sm font-bold text-[#175b36]">
              <Star size={15} fill="currentColor" />
              {hotel.rating}
            </span>

            <h1 className="mt-5 text-3xl font-extrabold">{hotel.name}</h1>

            <div className="mt-5 space-y-3 rounded-2xl border border-white/15 bg-[#103522] p-4 text-sm text-white">
              <p className="flex items-center gap-2">
                <MapPin size={18} className="text-[#9be5b2]" />
                {hotel.street || STREET}، مكة المكرمة
              </p>
              <p className="flex items-center gap-2">
                <BedDouble size={18} className="text-[#9be5b2]" />
                المسافة: {hotel.distance}
              </p>
              <p className="flex items-center gap-2">
                <Clock3 size={18} className="text-[#9be5b2]" />
                حوالي {hotel.walk} مشيًا
              </p>
            </div>

            <h2 className="mb-4 mt-7 text-lg font-bold">مميزات الإقامة</h2>
            <ul className="space-y-3">
              {hotel.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-[#e0eee4]"
                >
                  <Check size={17} className="text-[#9be5b2]" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3">
              <a
                href={bookingUrl}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2c9b5b] px-5 py-3.5 font-bold text-white transition hover:bg-[#237d49]"
              >
                <MessageCircle size={19} />
                احجز هذا الفندق
              </a>
              <a
                href={`tel:+${WHATSAPP}`}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#79a88a] px-5 py-3 font-bold text-white transition hover:bg-white/10"
              >
                <Phone size={18} />
                اتصل للاستفسار
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

const MADINAH_VIDEO = '/madinah.mp4';

const MADINAH_CATEGORIES = [
  {
    id: 'central',
    title: 'فنادق مركزية',
    desc: 'فنادق بجوار المسجد النبوي الشريف، حوالي 3 إلى 4 دقائق مشيًا.',
    chips: ['بجوار المسجد النبوي', '3 إلى 4 دقائق مشيًا'],
    icon: MapPin,
    image: '/2a74576edf065fa7d3b205181193e5a5.jpg',
    booking: 'فنادق مركزية - المدينة المنورة',
  },
  {
    id: 'economy',
    title: 'فنادق اقتصادية',
    desc: 'خيارات اقتصادية حوالي 10 إلى 14 دقيقة مشيًا، مع توصيل مجاني في أوقات الصلاة.',
    chips: ['10 إلى 14 دقيقة مشيًا', 'توصيل مجاني أوقات الصلاة'],
    icon: BusFront,
    image: '/70c3b392db81ca69b04c83c2550878f8.jpg',
    booking: 'فنادق اقتصادية - المدينة المنورة',
  },
];

function MadinahSection() {
  return (
    <div>
      <div className="relative mb-8 overflow-hidden rounded-[2rem] border border-[#174b35] bg-[#103522] shadow-xl">
        <video
          src={MADINAH_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          aria-label="المسجد النبوي الشريف"
          className="pointer-events-none block h-[240px] w-full object-cover sm:h-[420px]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071e16]/90 via-[#071e16]/40 to-transparent p-6 pt-24 text-white sm:p-8">
          <h3 className="text-2xl font-extrabold sm:text-3xl">المدينة المنورة</h3>
          <p className="mt-2 max-w-xl leading-7 text-[#d2e4d7]">
            إقامة قريبة من المسجد النبوي الشريف، بخيارات تناسب كل ميزانية.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {MADINAH_CATEGORIES.map(({ id, title, desc, chips, icon: Icon, image, booking }) => (
          <article
            key={id}
            className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#174b35] bg-[#174b35] shadow-[0_12px_35px_rgba(26,72,49,0.16)] sm:flex-row"
          >
            <div className="relative min-h-56 overflow-hidden bg-[#103522] sm:min-h-[260px] sm:w-[40%]">
              <img
                src={image}
                alt={title}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#236543] text-[#a5edba]">
                <Icon size={20} />
              </span>
              <h3 className="text-2xl font-extrabold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-[#d2e4d7]">{desc}</p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#e2eee5]">
                {chips.map((chip) => (
                  <span key={chip} className="inline-flex items-center gap-1.5 rounded-full bg-[#103522] px-3 py-2">
                    <Clock3 size={14} className="text-[#9be5b2]" />
                    {chip}
                  </span>
                ))}
              </div>

              <a
                href={`/?hotel=${encodeURIComponent(booking)}#booking`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2c9b5b] px-5 py-3.5 font-bold text-white transition hover:bg-[#237d49]"
              >
                <MessageCircle size={18} />
                احجز الآن
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Hotels() {
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [city, setCity] = useState('makkah');

  function openHotel(hotel) {
    setSelectedHotel(hotel);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeHotel() {
    setSelectedHotel(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (selectedHotel) {
    return <HotelDetails hotel={selectedHotel} onBack={closeHotel} />;
  }

  return (
    <section
      id="hotels"
      dir="rtl"
      className="relative overflow-hidden bg-[#f1f6f2] px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#d5e9da]/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <span className="inline-flex rounded-full bg-[#dceee1] px-4 py-2 text-sm font-bold text-[#1d6741]">
            إقامة مريحة في مكة
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-[#173b2e] sm:text-4xl">
            اختار الفندق الأنسب لك
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-[#60776a]">
            تفاصيل واضحة وخيارات إقامة قريبة، لتسهيل رحلتك من أول خطوة.
          </p>
        </header>

        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-full border border-[#b8d0bf] bg-white p-1.5 shadow-sm">
            {[
              { id: 'makkah', label: 'مكة المكرمة' },
              { id: 'madinah', label: 'المدينة المنورة' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCity(tab.id)}
                className={`rounded-full px-6 py-2.5 font-bold transition ${
                  city === tab.id
                    ? 'bg-[#174b35] text-white'
                    : 'text-[#174b35] hover:bg-[#e3efe6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {city === 'madinah' ? (
          <MadinahSection />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {HOTELS.map((hotel) => (
              <article
                key={hotel.id}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#174b35] bg-[#174b35] shadow-[0_12px_35px_rgba(26,72,49,0.16)] transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row"
              >
                <div className="relative min-h-56 overflow-hidden bg-[#103522] sm:min-h-[300px] sm:w-[40%]">
                  <img
                    src={hotel.images[0]}
                    alt={hotel.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 right-4 rounded-full bg-[#d9f2e0] px-3 py-2 text-xs font-bold text-[#175b36] shadow">
                    {hotel.walk} مشيًا
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full bg-[#d9f2e0] px-3 py-1 text-xs font-bold text-[#175b36]">
                    <Star size={13} fill="currentColor" />
                    {hotel.rating}
                  </span>

                  <h3 className="text-2xl font-extrabold text-white">
                    {hotel.name}
                  </h3>
                  <p className="mt-3 leading-7 text-[#d2e4d7]">{hotel.desc}</p>

                  <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#e2eee5]">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#103522] px-3 py-2">
                      <MapPin size={14} className="text-[#9be5b2]" />
                      {hotel.distance}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#103522] px-3 py-2">
                      <Clock3 size={14} className="text-[#9be5b2]" />
                      {hotel.walk}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#103522] px-3 py-2">
                      <Wifi size={14} className="text-[#9be5b2]" />
                      إنترنت
                    </span>
                  </div>

                  <button
                    onClick={() => openHotel(hotel)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2c9b5b] px-5 py-3.5 font-bold text-white transition hover:bg-[#237d49]"
                  >
                    اعرف تفاصيل الفندق
                    <ArrowLeft size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}