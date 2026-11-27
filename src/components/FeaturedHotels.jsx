import {
  ArrowLeft,
  BusFront,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';

const HOTELS = [
  {
    id: 'umm-makkah',
    name: 'فندق أم مكة من ميلينيوم',
    category: 'VIP',
    rating: '5 نجوم',
    walk: '17 دقيقة مشيًا',
    image: '/925625994.jpg',
    details: ['شارع إبراهيم الخليل', 'توصيل مجاني للحرم على مدار الساعة'],
  },
  {
    id: 'mawtin-lamar',
    name: 'فندق موطن لمار',
    category: 'اقتصادية',
    rating: '3 نجوم',
    walk: '15 دقيقة مشيًا',
    image: ' /mawtin-lamar-hotel-image-2.jpg',
    details: ['شارع إبراهيم الخليل', 'توصيل مجاني للحرم على مدار الساعة'],
  },
  {
    id: 'voco',
    name: 'فندق فوكو',
    category: 'الأكثر اختيارًا',
    rating: '5 نجوم',
    walk: '1200 متر من الحرم',
    image: '/WhatsApp Image 2026-11-25 at 12.59.54 AM.jpeg',
    details: ['شارع إبراهيم الخليل', 'توصيل مجاني للحرم على مدار الساعة'],
  },
];

function HotelCard({ hotel }) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-3xl border border-[#d7e4db] bg-white shadow-[0_12px_35px_rgba(26,72,49,0.10)] transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden sm:h-60">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute bottom-3 right-3 rounded-full bg-[#174b35]/95 px-4 py-2 text-xs font-bold text-white">
          {hotel.category}
          {hotel.category === 'VIP' && <Star className="mr-1 inline" size={13} />}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-extrabold text-[#173b2e] sm:text-xl">
            {hotel.name}
          </h3>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf2ec] px-3 py-1.5 text-xs font-bold text-[#174b35]">
            {hotel.rating}
            <Star size={13} className="text-[#b79439]" fill="currentColor" />
          </span>
        </div>

        <div className="mt-4 space-y-2 text-sm leading-6 text-[#60776a]">
          <p className="flex items-start gap-2">
            <MapPin size={17} className="mt-1 shrink-0 text-[#a8832a]" />
            {hotel.details[0]}، {hotel.walk}
          </p>
          <p className="flex items-start gap-2">
            <BusFront size={17} className="mt-1 shrink-0 text-[#a8832a]" />
            {hotel.details[1]}
          </p>
        </div>

        <a
          href={`/?hotel=${encodeURIComponent(hotel.name)}#booking`}
          className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#cbded1] px-4 py-3 text-sm font-bold text-[#174b35] transition hover:bg-[#174b35] hover:text-white"
        >
          <MessageCircle size={17} />
          احجز الفندق من هنا
        </a>
      </div>
    </article>
  );
}

export default function FeaturedHotels() {
  return (
    <section
      id="featured-hotels"
      dir="rtl"
      className="bg-[#f1f6f2] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-bold text-[#9a792b]">
              فنادق العمرة
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#173b2e] sm:text-4xl">
              فنادقنا المختارة لراحة المعتمرين
            </h2>
          </div>

        <a
  href="/hotels"
  className="inline-flex items-center gap-2 rounded-full bg-[#174b35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#205b3e]"
>
  <ArrowLeft size={17} />
عرض جميع الفنادق </a>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOTELS.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </section>
  );
}
