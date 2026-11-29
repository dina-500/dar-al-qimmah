import { useEffect, useRef, useState } from 'react';

let currentActiveVideo = null;

export function useScrollVideo({ threshold = 0.4 } = {}) {
  const videoRef = useRef(null);
  const isInViewRef = useRef(false);
  const hasInteractedRef = useRef(false);
  const [ratio, setRatio] = useState(16 / 9);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const pauseVideo = () => {
      video.pause();
      if (currentActiveVideo === video) {
        currentActiveVideo = null;
      }
    };

    const startAutoPlayback = () => {
      if (!isInViewRef.current) return;

      if (currentActiveVideo && currentActiveVideo !== video) {
        currentActiveVideo.pause();
      }
      currentActiveVideo = video;

      if (!hasInteractedRef.current) {
        video.muted = true;
      }
      video.volume = 1;

      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting && entry.intersectionRatio >= threshold;
        isInViewRef.current = inView;

        if (inView) {
          startAutoPlayback();
        } else {
          pauseVideo();
        }
      },
      { threshold: [0, threshold] },
    );

    observer.observe(video);

    const handleFirstInteraction = () => {
      hasInteractedRef.current = true;
      video.muted = false;
      video.volume = 1;

      if (isInViewRef.current && video.paused) {
        video.play().catch(() => {});
      }
    };

    const handleVolumeChange = () => {
      if (!video.muted) {
        hasInteractedRef.current = true;
      }
    };

    video.addEventListener('volumechange', handleVolumeChange);
    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true, once: true });
    window.addEventListener('click', handleFirstInteraction, { passive: true, once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { passive: true, once: true });

    return () => {
      observer.disconnect();
      pauseVideo();
      video.removeEventListener('volumechange', handleVolumeChange);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [threshold]);

  const handleLoadedMetadata = (event) => {
    const { videoWidth, videoHeight } = event.currentTarget;
    if (videoHeight) {
      setRatio(videoWidth / videoHeight);
    }
  };

  return {
    videoRef,
    ratio,
    handleLoadedMetadata,
  };
}