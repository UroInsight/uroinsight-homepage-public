"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { VideoContent } from "@/content/types";
import { prefersReducedMotion } from "@/lib/motion";

type Props = VideoContent & {
  className?: string;
};

/**
 * 소리 없이 반복하는 소개 영상. 화면에 절반 이상 들어오면 재생하고, 벗어나면 멈춘다.
 * 움직임 줄이기를 켠 방문자에게는 자동 재생하지 않고 대표 그림(poster)만 보여 준다. 재생바로 직접 틀 수는 있다.
 * 처음에는 대표 그림만 받고, 영상은 재생할 때 받는다(preload="none").
 */
export default function AutoplayVideo({ src, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  // 다른 페이지로 가면 이 페이지는 지워지지 않고 숨겨진다(Next.js cacheComponents).
  // 숨겨도 영상은 저절로 멈추지 않으므로, 숨겨지기 전에 멈춘다. 다시 보이면 아래 효과가 새로 실행돼 다시 지켜본다.
  useLayoutEffect(() => {
    const video = ref.current;
    return () => video?.pause();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || prefersReducedMotion()) return;

    // 방문자가 재생바로 직접 멈췄다면, 다시 화면에 들어와도 자동 재생하지 않는다.
    let pausedByUser = false;
    let pausingByObserver = false;
    const handlePause = () => {
      if (!pausingByObserver) pausedByUser = true;
      pausingByObserver = false;
    };
    const handlePlay = () => {
      pausedByUser = false;
    };
    video.addEventListener("pause", handlePause);
    video.addEventListener("play", handlePlay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!pausedByUser) video.play().catch(() => {});
        } else if (!video.paused) {
          pausingByObserver = true;
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("play", handlePlay);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      controls
      preload="none"
      className={className}
    />
  );
}
