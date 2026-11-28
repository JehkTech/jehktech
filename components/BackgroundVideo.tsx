'use client';

import { useEffect, useRef } from 'react';

const VIDEO_URL =
  '/assets/aistudio/_DRAFT__kling_20261128_VIDEO_animate_5818_0_1ead2b09.mp4';
const SENSITIVITY = 0.8;

export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  useEffect(() => {
    const seekTo = (nextTime: number) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }
      targetTimeRef.current = Math.max(0, Math.min(video.duration, nextTime));
      if (!isSeekingRef.current) {
        isSeekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        prevXRef.current = e.clientX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = e.clientX;
        return;
      }

      const delta = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;

      const timeOffset =
        (delta / Math.max(1, window.innerWidth)) * SENSITIVITY * video.duration;
      seekTo(targetTimeRef.current + timeOffset);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const video = videoRef.current;
      if (
        !touch ||
        !video ||
        !Number.isFinite(video.duration) ||
        video.duration <= 0
      ) {
        return;
      }
      if (prevXRef.current === null) {
        prevXRef.current = touch.clientX;
        return;
      }
      const delta = touch.clientX - prevXRef.current;
      prevXRef.current = touch.clientX;

      const timeOffset =
        (delta / Math.max(1, window.innerWidth)) * SENSITIVITY * video.duration;
      seekTo(targetTimeRef.current + timeOffset);
    };

    const handleScroll = () => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      seekTo(scrollRatio * video.duration);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.01) {
      video.currentTime = targetTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  };

  const handleLoadedMetadata = () => {
    isSeekingRef.current = false;
    targetTimeRef.current = 0;
  };

  return (
    <>
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
        onLoadedMetadata={handleLoadedMetadata}
        className="fixed inset-0 z-0 h-full w-full object-cover pointer-events-none"
        style={{ objectPosition: 'center center' }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 z-0 bg-gradient-to-t from-black/75 via-black/40 to-black/50 pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}
