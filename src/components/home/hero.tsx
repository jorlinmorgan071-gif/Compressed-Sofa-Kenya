"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, MapPin, ShieldCheck, Truck } from "lucide-react";
import { ShimmerButton } from "@/components/ui/magicui/shimmer-button";
import { ActionPill } from "@/components/ui/kokonut/action-pill";
import { useHeroEntrance } from "@/components/anime/hero-entrance";
import { LazyVideo } from "@/components/home/lazy-video";
import { FEATURED_CLIP } from "@/data/catalog";
import { cn } from "@/lib/utils";

// Three.js ambience loads client-side only; falls back to a CSS glow inside.
const HeroParticleField = dynamic(
  () => import("@/components/three/hero-particles").then((m) => m.HeroParticleField),
  { ssr: false },
);

function HeadlineWords() {
  const words = ["Luxury", "Comfort,"];
  const words2 = ["Delivered", "Compact"];
  return (
    <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[1.02] tracking-tight">
      <span className="block">
        {words.map((w, i) => (
          <span key={w} data-hero="word" className={cn("mr-[0.28em] inline-block", i === 1 && "italic text-brass")}>
            {w}
          </span>
        ))}
      </span>
      <span className="block">
        {words2.map((w, i) => (
          <span key={w} data-hero="word" className={cn("mr-[0.28em] inline-block", i === 0 && "italic text-brass")}>
            {w}
          </span>
        ))}
      </span>
    </h1>
  );
}

export function Hero({ onWatchVideo }: { onWatchVideo: () => void }) {
  const scopeRef = useHeroEntrance();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [heroMode, setHeroMode] = useState<"studio" | "real">("studio");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const sofaY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, prefersReduced ? 1 : 0.25]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-canvas"
      aria-labelledby="hero-heading"
    >
      {/* ambient background */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 44% at 66% 40%, rgba(218,185,130,0.10), transparent 72%), radial-gradient(38% 34% at 22% 76%, rgba(77,158,131,0.07), transparent 70%), linear-gradient(180deg, #0C0D10 0%, #121418 88%, #0C0D10 100%)",
        }}
      />
      <HeroParticleField />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-6 lg:pb-24 lg:pt-40">
        {/* copy column */}
        <motion.div ref={scopeRef} style={{ y: copyY, opacity: fade }} className="relative z-10">
          <div
            data-hero="badge"
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-hairline bg-panel/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted backdrop-blur-sm"
          >
            <MapPin className="h-3.5 w-3.5 text-brass" aria-hidden />
            Store #7 · Lumbumba Road, Likoni
          </div>

          <HeadlineWords />

          <p
            data-hero="badge"
            className="mt-6 max-w-md text-[15px] leading-relaxed text-muted"
          >
            Museum-grade comfort engineered to ship small. Every sofa is
            vacuum-compressed, delivered in one compact pack, and unfurls to
            full luxury in front of your eyes — watch the real videos below.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <div data-hero="cta">
              <ShimmerButton onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" })}>
                Shop Now <ArrowRight className="h-4 w-4" aria-hidden />
              </ShimmerButton>
            </div>
            <div data-hero="cta">
              <ActionPill ariaLabel="Watch the sofa expand in real time" onClick={onWatchVideo}>
                Watch Real-Time Video
              </ActionPill>
            </div>
          </div>

          <div data-hero="badge" className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[12px] text-muted">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-sage" aria-hidden />
              From <strong className="text-alabaster">KES 1,500</strong>
            </span>
            <span className="inline-flex items-center gap-2">
              <Truck className="h-4 w-4 text-sage" aria-hidden />
              Mombasa & countrywide delivery
            </span>
          </div>
        </motion.div>

        {/* sofa visual column */}
        <motion.div style={{ y: sofaY }} className="relative z-10">
          <div className="relative mx-auto w-full max-w-[520px]">
            <div
              aria-hidden
              data-hero="shadow"
              className="absolute -bottom-8 left-1/2 h-14 w-[78%] -translate-x-1/2 rounded-[100%] bg-black/70 blur-2xl"
            />

            {/* Studio vs Real toggle */}
            <div className="absolute right-0 top-4 z-20 flex rounded-full border border-hairline bg-[#0C0D10]/80 p-1 backdrop-blur-md">
              {(["studio", "real"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setHeroMode(mode)}
                  aria-pressed={heroMode === mode}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-all",
                    heroMode === mode
                      ? "bg-brass text-[#171208]"
                      : "text-muted hover:text-alabaster",
                  )}
                >
                  {mode === "studio" ? "Studio" : "Real Video"}
                </button>
              ))}
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] panel">
              {heroMode === "studio" ? (
                <motion.img
                  src="/images/hero-sofa.webp"
                  alt="Camel modular L-shaped sofa floating in a dark architectural studio — the Compressed Sofa Kenya hero piece"
                  className="h-full w-full object-cover"
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  loading="eager"
                />
              ) : (
                <LazyVideo
                  src={FEATURED_CLIP.mp4}
                  poster={FEATURED_CLIP.poster}
                  alt="Real video of a vacuum-sealed sofa expanding to full size"
                  className="h-full w-full"
                  controls
                  loop
                  aspect="h-full w-full"
                />
              )}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_1px_0_rgba(247,245,240,0.06)]"
              />
            </div>

            {/* floating spec chips */}
            <div className="absolute -left-3 bottom-16 z-10 hidden rounded-2xl panel px-4 py-3 sm:block lg:-left-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Expands to</p>
              <p className="font-display text-2xl font-semibold text-alabaster">7 Seats</p>
              <p className="text-[10px] text-muted">Camel L-Shape · KES 6,999</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
