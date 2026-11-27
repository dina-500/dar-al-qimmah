const rows = [
  { pkg: "VIP", depart: "الإثنين", back: "الأربعاء", seats: "مقاعد محدودة" },
  { pkg: "VIP", depart: "الخميس", back: "السبت", seats: "مقاعد محدودة" },
  { pkg: "الاقتصادية", depart: "يوميًا", back: "حسب الباقة", seats: "حسب التوفر" },
];

const headers = ["الباقة", "الانطلاق من الرياض", "العودة من مكة", "المقاعد"];

export default function Schedule() {
  return (
    <section
      id="schedule"
      dir="rtl"
      className="bg-white py-16 font-[Tajawal] transition-colors dark:bg-[#101a15] md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* العنوان */}
        <div className="flex items-center gap-3 text-sm font-bold text-[#a8832a] dark:text-[#d4af4f]">
          <span className="h-px w-12 bg-[#a8832a] dark:bg-[#d4af4f]" />
          المواعيد
        </div>
        <h2 className="mt-3 font-[Rakkas] text-3xl text-[#143a33] dark:text-white md:text-5xl">
          أقرب مواعيد رحلات العمرة
        </h2>
        <p className="mt-3 max-w-2xl leading-8 text-[#5b6b63] dark:text-white/70">
          تنطلق رحلاتنا من الرياض إلى مكة المكرمة والمدينه المنورة وفق جدول أسبوعي ثابت، ويتم تأكيد الموعد
          النهائي عند الحجز.
        </p>

        {/* الجدول - على الموبايل بيتحرك أفقياً */}
        <div className="mt-10 overflow-x-auto rounded-[2rem] border border-[#e3e8e5] bg-white shadow-[0_24px_60px_-24px_rgba(20,58,51,0.25)] dark:border-white/10 dark:bg-[#16241d] dark:shadow-black/40">
          <table className="w-full min-w-[640px] border-collapse text-right">
            <thead>
              <tr className="bg-[#17392e] text-white dark:bg-[#0c1511]">
                {headers.map((h) => (
                  <th key={h} className="px-8 py-5 text-base font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={i}
                  className="border-t border-[#e3e8e5] transition-colors hover:bg-[#f6f8f7] dark:border-white/10 dark:hover:bg-white/5"
                >
                  <td className="px-8 py-5 font-bold text-[#143a33] dark:text-white">
                    {r.pkg}
                  </td>
                  <td className="px-8 py-5 text-[#5b6b63] dark:text-white/75">
                    {r.depart}
                  </td>
                  <td className="px-8 py-5 text-[#5b6b63] dark:text-white/75">
                    {r.back}
                  </td>
                  <td className="px-8 py-5 text-[#5b6b63] dark:text-white/75">
                    {r.seats}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-[#5b6b63] dark:text-white/60">
          لتأكيد الموعد ولمعرفة توفر المقاعد الحالية، تواصل معنا عبر واتساب أو الهاتف.
        </p>
      </div>
    </section>
  );
}