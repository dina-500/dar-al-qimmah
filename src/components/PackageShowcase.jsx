import { ArrowLeft, Check, Clock3, Crown, MessageCircle } from 'lucide-react';

const PACKAGES = [
  {
    id: 'vip',
    name: 'رحلة عمرة VIP',
    type: 'VIP',
    duration: '7 أيام',
    image: '/800_695bdfb2496d2.avif',
    description: 'تجربة عمرة مميزة تشمل كل ما تحتاجينه لأداء المناسك بسهولة وطمأنينة.',
    labels: ['مكة فقط', 'باصات مريحة', 'إقامة 5 نجوم'],
    features: [
      'إقامة فندقية فاخرة قريبة من الحرم',
      'باصات VIP حديثة ومكيّفة',
      'تنظيم وإشراف للبرنامج',
      'متابعة الرحلة من التسجيل حتى العودة',
    ],
  },
  {
    id: 'economy',
    name: 'رحلة عمرة اقتصادية',
    type: 'الاقتصادية',
    duration: '7 أيام',
    image: '/800_695abb56df46a.avif',
    description: 'رحلة مريحة توفر خدمات مناسبة لأداء المناسك مع خيارات إقامة اقتصادية.',
    labels: ['مكة فقط', 'باصات مكيّفة', 'إقامة 3–4 نجوم'],
    features: [
      'إقامة مريحة وقريبة من الحرم',
      'باصات مكيّفة للتنقل براحة',
      'تنظيم وإشراف للبرنامج',
      'متابعة يومية للرحلة',
    ],
  },
];

function PackageCard({ item }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-[#d2e1d7] bg-white shadow-[0_12px_35px_rgba(26,72,49,0.10)]">
      <div className="relative h-52 overflow-hidden sm:h-64">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
        />

        <span
          className={`absolute right-4 top-4 inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-bold ${
            item.id === 'vip'
              ? 'bg-[#d4af4f] text-[#173b2e]'
              : 'bg-[#174b35] text-white'
          }`}
        >
          {item.id === 'vip' && <Crown size={15} />}
          {item.type}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-extrabold text-[#173b2e] sm:text-2xl">
            {item.name}
          </h3>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf2ec] px-3 py-1.5 text-xs font-bold text-[#174b35]">
            <Clock3 size={14} />
            {item.duration}
          </span>
        </div>

        <p className="mt-3 text-sm leading-7 text-[#60776a]">
          {item.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {item.labels.map((label) => (
            <span
              key={label}
              className="rounded-full border border-[#cbded1] bg-[#f3f7f4] px-3 py-1.5 text-xs font-semibold text-[#315d44]"
            >
              {label}
            </span>
          ))}
        </div>

        <ul className="mt-5 space-y-3">
          {item.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-sm leading-6 text-[#52675a]"
            >
              <Check size={17} className="mt-1 shrink-0 text-[#28744c]" />
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-1 gap-2 border-t border-[#e0e9e3] pt-5 sm:grid-cols-2">
          <a
            href="/packages"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#174b35] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#236543]"
          >
            تفاصيل الباقة
            <ArrowLeft size={16} />
          </a>

          <a
            href={`/?type=${item.id}#booking`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#cbded1] bg-white px-4 py-3 text-sm font-bold text-[#174b35] transition hover:bg-[#f1f6f2]"
          >
            <MessageCircle size={16} />
            احجز الباقة الآن
          </a>
        </div>
      </div>
    </article>
  );
}

export default function PackageShowcase() {
  return (
    <section
      id="package-showcase"
      dir="rtl"
      className="bg-[#f1f6f2] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-bold text-[#9a792b]">
              باقات العمرة المتنوعة
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#173b2e] sm:text-4xl">
              اختار ما يناسب ميزانيتك
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#60776a]">
            رحلات يومية من الرياض بأفضل الأسعار وباقات مصممة لتلبية احتياجاتك
            الروحانية والمالية.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {PACKAGES.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
