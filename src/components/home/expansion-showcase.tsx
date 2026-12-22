"use client";

import { PackageOpen, Boxes, Armchair } from "lucide-react";
import { LazyVideo } from "@/components/home/lazy-video";
import { ScrollReveal } from "@/components/ui/motion-primitives/scroll-reveal";
import { FEATURED_CLIP } from "@/data/catalog";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: PackageOpen,
    step: "01",
    title: "Delivered Vacuum-Sealed",
    body: "Your sofa leaves Store #7 rolled, compressed and sealed — light enough to carry, compact enough to fit any delivery vehicle.",
    image: "/media/frames/unboxing-roll-raw.png",
  },
  {
    icon: Boxes,
    step: "02",
    title: "Unbox In Minutes",
    body: "Cut the seal and step back. No tools, no assembly manual — the engineered foam begins drawing air the moment it's free.",
    image: "/media/frames/unboxing-inflate-raw.png",
  },
  {
    icon: Armchair,
    step: "03",
    title: "Expands To Full Luxury Comfort",
    body: "In a few hours it settles into its full silhouette: deep seats, plump cushions, showroom-quality comfort in your living room.",
    image: "/media/frames/unboxing-expanded-raw.png",
  },
];

/**
 * "See It Expand in Real Time" — featured playable showcase with a
 * scroll-linked reveal plus the 3-step visual flow (21st.dev split-screen
 * pattern on the steps column).
 */
export function ExpansionShowcase() {
  return (
    <section
      id="unboxing"
      className="relative scroll-mt-24 bg-canvas py-20 lg:py-28"
      aria-labelledby="unboxing-heading"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="mb-12 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-brass">
                The compressed-sofa miracle
              </p>
              <h2 id="unboxing-heading" className="font-display text-4xl font-medium leading-tight sm:text-5xl">
                See It Expand <span className="italic text-brass">in Real Time</span>
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
                No CGI. Every clip on this page is real footage of the exact
                stock we sell at Store #7 — filmed the moment a sealed roll
                becomes a full-size luxury sofa.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          {/* featured video player */}
          <ScrollReveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[2rem] panel">
              <LazyVideo
                src={FEATURED_CLIP.mp4}
                poster={FEATURED_CLIP.poster}
                alt="Featured real-time video: a vacuum-sealed grey five-seater sofa expanding to full size after unboxing"
                controls
                loop
                className="shadow-[inset_0_1px_0_rgba(247,245,240,0.05)]"
                aspect="aspect-[3/4] sm:aspect-[16/10]"
              />
              <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-hairline bg-black/55 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-alabaster backdrop-blur-md">
                Featured · Real-Time Expansion
              </div>
            </div>
          </ScrollReveal>

          {/* 3-step visual flow */}
          <div className="flex flex-col gap-5">
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.step} delay={0.12 + i * 0.1}>
                <div
                  className={cn(
                    "group relative flex items-stretch gap-5 overflow-hidden rounded-3xl panel p-5",
                    "transition-transform duration-500 hover:-translate-y-1",
                  )}
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl border border-hairline sm:h-28 sm:w-24">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={step.image}
                      alt={`${step.title} — real footage still`}
                      className="h-full w-full object-cover transition-transform duration-700 md:hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-semibold italic text-brass/90">
                        {step.step}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-brass/10 text-brass">
                        <step.icon className="h-4 w-4" aria-hidden />
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[15px] font-semibold text-alabaster">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
