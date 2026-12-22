"use client";

import { useEffect, useRef } from "react";
import { animate, stagger, type JSAnimation } from "animejs";

/**
 * Anime.js v5 hero entrance choreography (https://animejs.com/documentation/engine/engine-parameters).
 *
 * Runs an isolated timeline inside the hero ref:
 *  - hairline badge draws in
 *  - headline words rise with stagger
 *  - CTAs pop in sequentially
 *  - floating sofa shadow gets a gentle looping pulse
 *
 * All animations are created from this component and fully cleaned up
 * (`.cancel()` / `.pause()`) on unmount, and never started under
 * prefers-reduced-motion.
 */
export function useHeroEntrance(enabled = true) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || !scopeRef.current) return;
    const scope = scopeRef.current;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const running: JSAnimation[] = [];

    const badges = scope.querySelectorAll<HTMLElement>("[data-hero='badge']");
    const words = scope.querySelectorAll<HTMLElement>("[data-hero='word']");
    const ctas = scope.querySelectorAll<HTMLElement>("[data-hero='cta']");
    const shadow = scope.querySelector<HTMLElement>("[data-hero='shadow']");

    try {
      if (badges.length) {
        running.push(
          animate(badges, {
            opacity: [0, 1],
            translateY: [14, 0],
            duration: 700,
            ease: "outQuad",
            delay: 120,
          }),
        );
      }
      if (words.length) {
        running.push(
          animate(words, {
            opacity: [0, 1],
            translateY: [34, 0],
            filter: ["blur(8px)", "blur(0px)"],
            duration: 950,
            ease: "outExpo",
            delay: stagger(90, { start: 260 }),
          }),
        );
      }
      if (ctas.length) {
        running.push(
          animate(ctas, {
            opacity: [0, 1],
            scale: [0.92, 1],
            duration: 620,
            ease: "outBack",
            delay: stagger(90, { start: 720 }),
          }),
        );
      }
      if (shadow) {
        const loop = animate(shadow, {
          scaleX: [1, 1.06, 1],
          opacity: [0.55, 0.75, 0.55],
          duration: 5200,
          ease: "inOutSine",
          loop: true,
        });
        running.push(loop);
      }
    } catch {
      // anime.js failures must never break the page render.
    }

    return () => {
      for (const anim of running) {
        try {
          anim.cancel();
        } catch {
          anim.pause();
        }
      }
    };
  }, [enabled]);

  return scopeRef;
}
