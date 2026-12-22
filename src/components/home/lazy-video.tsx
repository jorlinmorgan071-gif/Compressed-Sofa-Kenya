"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Lazy real-video player used across the site.
 * - `preload="none"` + poster keeps the initial page load light
 * - an IntersectionObserver attaches the source only when near the viewport
 * - `autoplayInView` (muted loop) powers the reels strip
 * - full featured variant powers the "See It Expand" showcase
 */
export function LazyVideo({
  src,
  poster,
  className,
  objectPosition,
  autoplayInView = false,
  controls = false,
  loop = false,
  muted = true,
  aspect,
  alt,
}: {
  src: string;
  poster: string;
  className?: string;
  objectPosition?: string;
  autoplayInView?: boolean;
  controls?: boolean;
  loop?: boolean;
  muted?: boolean;
  aspect?: string;
  alt: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [attached, setAttached] = useState(false);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(muted);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    // Sync React state from the external <video> element via events
    // (never setState directly inside the effect body).
    const onPlay = () => {
      setPlaying(true);
      setUserPaused(false);
    };
    const onPause = () => setPlaying(false);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
          if (entry.isIntersecting && !attached) {
            // Attach source only when the player is near the viewport.
            el.src = src;
            el.load();
            setAttached(true);
          }
        }
      },
      { rootMargin: "280px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
    };
  }, [src, attached]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !attached) return;
    if (autoplayInView) {
      if (inView && !userPaused && !document.hidden) {
        void el.play().catch(() => undefined);
      } else {
        el.pause();
      }
    }
  }, [inView, attached, autoplayInView, userPaused]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      setUserPaused(false);
      void el.play().catch(() => undefined);
    } else {
      setUserPaused(true);
      el.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <div
      className={cn("group/video relative overflow-hidden", aspect, className)}
      style={objectPosition ? { objectPosition } : undefined}
    >
      <video
        ref={videoRef}
        poster={poster}
        muted={isMuted}
        loop={loop}
        playsInline
        preload="none"
        aria-label={alt}
        className="h-full w-full object-cover"
        onClick={controls ? togglePlay : undefined}
      />
      {controls && (
        <>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/55 via-transparent to-black/10 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-brass/70"
          >
            <span
              className={cn(
                "flex h-16 w-16 items-center justify-center rounded-full border border-brass/50 bg-black/45 backdrop-blur-md text-brass transition-all duration-300",
                playing
                  ? "opacity-40 hover:opacity-100"
                  : "opacity-100 scale-100",
              )}
            >
              {playing ? <Pause className="h-6 w-6" aria-hidden /> : <Play className="ml-1 h-6 w-6" aria-hidden />}
            </span>
          </button>
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-black/50 text-alabaster backdrop-blur-md transition-colors hover:text-brass focus:outline-none focus-visible:ring-2 focus-visible:ring-brass/70"
            >
              {isMuted ? <VolumeX className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
            </button>
          </div>
          {!playing && (
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-hairline bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-alabaster backdrop-blur-md">
              Real video · Store stock
            </span>
          )}
        </>
      )}
      {autoplayInView && !playing && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-black/40 text-brass opacity-80">
            <Play className="ml-0.5 h-5 w-5" aria-hidden />
          </span>
        </span>
      )}
    </div>
  );
}
