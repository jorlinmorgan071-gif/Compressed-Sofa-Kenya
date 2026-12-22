"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/motion-primitives/scroll-reveal";
import { BorderBeam } from "@/components/ui/magicui/border-beam";

/**
 * Split-screen editorial story block (21st.dev / Vengence UI pattern) —
 * full-bleed lifestyle imagery with architectural copy and stat pills.
 */
export function StorySection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      className="relative bg-canvas-raised py-20 lg:py-28"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* image side */}
          <ScrollReveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] panel">
                <motion.img
                  src="/images/hero-lifestyle.webp"
                  alt="Camel modular L-shaped sofa styled in a modern minimalist living room"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                  initial={prefersReduced ? false : { scale: 1.08 }}
                  whileInView={prefersReduced ? undefined : { scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <div className="absolute -bottom-8 -right-3 hidden w-52 overflow-hidden rounded-3xl panel sm:block lg:-right-8">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/lifestyle-cream-2seater.webp"
                    alt="Ivory cloud boucle sofa in a bright minimalist living room"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                  <BorderBeam duration={9} />
                </div>
                <p className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Cloud Bouclé · 2-Seater
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* copy side */}
          <div className="order-1 lg:order-2">
            <ScrollReveal>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-brass">
                From our floor to your living room
              </p>
              <h2 id="story-heading" className="font-display text-4xl font-medium leading-tight sm:text-5xl">
                The showroom, <span className="italic text-brass">vacuum-sealed</span>
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                We walk our Likoni showroom floor and pick the pieces we would
                put in our own homes — deep-seat classics, cloud bouclé, bold
                Togo loungers. Then we compress each one to a fraction of its
                size so it ships to your door without a moving truck.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Same sofa. Same comfort. A fraction of the logistics — that&apos;s
                the compressed-sofa difference.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { value: "13", label: "Designs in stock" },
                  { value: "1", label: "Compact pack per sofa" },
                  { value: "24h", label: "Typical Mombasa delivery" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl panel-inset px-4 py-4 text-center">
                    <p className="font-display text-3xl font-semibold text-brass">{stat.value}</p>
                    <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <a
                href="#showroom"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brass transition-colors hover:text-[#e9cf9d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
              >
                Visit us at Store #7
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
