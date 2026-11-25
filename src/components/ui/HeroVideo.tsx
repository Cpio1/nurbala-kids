"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import type { Video } from "@/lib/media";
import { asset } from "@/lib/media";
import { ShapeFrame } from "./ShapeFrame";
import type { ShapeName } from "./shapes";

/**
 * Видео main-page2. Браузеры разрешают автозапуск только без звука —
 * поэтому видео стартует беззвучно (muted + playsInline для iOS),
 * а звук включается кнопкой (действие пользователя снимает ограничение).
 */
export function HeroVideo({
  video,
  shape,
  frame,
  shadow,
  className,
}: {
  video: Video;
  shape: ShapeName;
  frame?: string;
  shadow?: string;
  className?: string;
}) {
  const { t } = useLang();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      v.pause();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- синхронизация с состоянием видео-элемента
      setPaused(true);
      return;
    }
    v.play().catch(() => setPaused(true));
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next && v.paused) v.play().then(() => setPaused(false)).catch(() => {});
  };

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPaused(false)).catch(() => {});
    else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div className={`relative ${className ?? ""}`}>
      <ShapeFrame shape={shape} frame={frame} shadow={shadow} className="h-full w-full">
        <video
          ref={ref}
          className="h-full w-full object-cover"
          style={{ objectPosition: "50% 35%" }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={t.hero.videoLabel}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        >
          <source src={asset(video.src)} type={video.type} />
        </video>
      </ShapeFrame>
      {/* Кнопки вне фигурной маски — их не обрезает */}
      <div className="absolute -bottom-2 right-[6%] z-10 flex gap-1.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? t.hero.play : t.hero.pause}
          className="grid h-11 w-11 place-items-center bg-white text-brown-deep shadow-[0_3px_0_#FFD8A8] transition-transform hover:scale-110 active:scale-95"
          style={{ borderRadius: "48% 52% 46% 54% / 54% 46% 52% 48%" }}
        >
          {paused ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M8 5.5v13c0 .8.9 1.3 1.6.8l10-6.5c.6-.4.6-1.2 0-1.6l-10-6.5C8.9 4.2 8 4.7 8 5.5Z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><rect x="6" y="5" width="4.2" height="14" rx="1.6" /><rect x="13.8" y="5" width="4.2" height="14" rx="1.6" /></svg>
          )}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? t.hero.soundOn : t.hero.soundOff}
          aria-pressed={!muted}
          className={`flex h-11 items-center gap-1.5 px-3 text-sm font-extrabold shadow-[0_3px_0_#F0761A] transition-transform hover:scale-105 active:scale-95 ${muted ? "bg-orange text-white" : "bg-yellow text-brown-deep"}`}
          style={{ borderRadius: "24px 28px 22px 26px / 26px 22px 28px 24px" }}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor" />
            {muted ? <path d="m16 9.5 5 5m0-5-5 5" /> : <path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />}
          </svg>
          <span className="hidden sm:inline">{muted ? t.hero.soundOn : t.hero.soundOff}</span>
        </button>
      </div>
    </div>
  );
}
