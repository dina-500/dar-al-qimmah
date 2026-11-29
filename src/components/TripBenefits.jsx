import { useEffect, useState } from 'react';
import { useScrollVideo } from '../hooks/useScrollVideo';

export default function TripBenefits() {
  const { videoRef, ratio, handleLoadedMetadata } = useScrollVideo({
    threshold: 0.4,
  });

  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncMuteState = () => {
      setIsMuted(video.muted);
    };

    syncMuteState();
    video.addEventListener('volumechange', syncMuteState);
    video.addEventListener('loadedmetadata', syncMuteState);

    return () => {
      video.removeEventListener('volumechange', syncMuteState);
      video.removeEventListener('loadedmetadata', syncMuteState);
    };
  }, [videoRef]);

  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1;
    }
    setIsMuted(nextMuted);

    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  return (
    <section dir="rtl" className="w-full bg-[#f1f6f2] px-1.5 py-5 sm:px-6 sm:py-10">
      <div
        className="relative mx-auto w-full max-h-[82svh] overflow-hidden rounded-2xl bg-[#0c3b28] shadow-xl sm:w-[min(100%,calc(78svh*var(--video-ratio)))] sm:max-h-none"
        style={{
          '--video-ratio': ratio,
          aspectRatio: ratio,
        }}
      >
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={isMuted ? 'افتح الصوت' : 'كتم الصوت'}
          className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-xs font-medium text-white shadow-md backdrop-blur-md transition hover:bg-black/85 active:scale-95 sm:top-3 sm:right-3 sm:px-3.5 sm:py-1.5"
        >
          <span className="text-[13px] leading-none">{isMuted ? '🔇' : '🔊'}</span>
          <span>{isMuted ? 'افتح الصوت' : 'الصوت مفعل'}</span>
        </button>

        <video
          ref={videoRef}
          className="block h-full w-full object-cover sm:object-contain"
          controls
          playsInline
          preload="auto"
          aria-label="فيديو دار القمة لتنظيم رحلات العمرة"
          onLoadedMetadata={handleLoadedMetadata}
        >
          <source src="/dar-alqimma-promo-pro-horizontal.mp4" type="video/mp4" />
          متصفحك لا يدعم تشغيل الفيديو.
        </video>
      </div>
    </section>
  );
}