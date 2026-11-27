import { useEffect, useRef, useState } from 'react';

export default function TripBenefits() {
  const videoRef = useRef(null);
  const [needsTap, setNeedsTap] = useState(false);
  const [ratio, setRatio] = useState(16 / 9);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
          video.play()
            .then(() => setNeedsTap(false))
            .catch(() => setNeedsTap(true));
        } else {
          video.pause();
          setNeedsTap(false);
        }
      },
      { threshold: [0, 0.45, 1] },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const enableSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.play()
      .then(() => setNeedsTap(false))
      .catch(() => setNeedsTap(true));
  };

  return (
    <section dir="rtl" className="bg-[#f1f6f2] px-3 py-7 sm:px-6 sm:py-10">
      <div
        className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl shadow-xl"
        style={{
          width: `min(100%, calc(78svh * ${ratio}))`,
          aspectRatio: ratio,
        }}
      >
        <video
          ref={videoRef}
          className="block h-full w-full object-contain"
          controls
          playsInline
          preload="metadata"
          aria-label="فيديو دار القمة لتنظيم رحلات العمرة"
          onLoadedMetadata={(event) => {
            const { videoWidth, videoHeight } = event.currentTarget;
            if (videoHeight) setRatio(videoWidth / videoHeight);
          }}
        >
          <source src="/dar-alqimma-promo-pro-horizontal.mp4" type="video/mp4" />
          متصفحك لا يدعم تشغيل الفيديو.
        </video>

        {needsTap && (
          <button
            type="button"
            onClick={enableSound}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#174b35] px-5 py-3 font-bold text-white shadow-lg"
          >
            اضغطي لتشغيل الفيديو بالصوت
          </button>
        )}
      </div>
    </section>
  );
}
