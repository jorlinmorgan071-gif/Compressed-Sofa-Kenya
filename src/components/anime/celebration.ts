"use client";

import { useEffect, useRef } from "react";
import { createTimeline, type JSAnimation } from "animejs";

/**
 * Order-confirmation celebration.
 *
 * Spawns brass/sage particles inside the given container and bursts them
 * outward with Anime.js (https://animejs.com). Every animation is cancelled
 * when the container unmounts or the celebration ends.
 */
export function useCelebration(active: boolean) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !containerRef.current) return;
    const container = containerRef.current;
    container.innerHTML = "";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const colors = ["#DAB982", "#F7E7C3", "#4D9E83", "#F7F5F0"];
    const particles: HTMLElement[] = [];

    for (let i = 0; i < 36; i++) {
      const dot = document.createElement("span");
      dot.style.cssText = `position:absolute;left:50%;top:55%;width:${5 + Math.random() * 6}px;height:${
        5 + Math.random() * 6
      }px;border-radius:${Math.random() > 0.5 ? "50%" : "2px"};background:${
        colors[i % colors.length]
      };opacity:0;pointer-events:none;`;
      container.appendChild(dot);
      particles.push(dot);
    }

    let anims: JSAnimation[] = [];
    try {
      const tl = createTimeline({ defaults: { ease: "outExpo" } });
      tl.add(particles, {
        translateX: () => (Math.random() - 0.5) * 420,
        translateY: () => (Math.random() - 0.7) * 380,
        rotate: () => (Math.random() - 0.5) * 320,
        opacity: [{ to: 1, duration: 40 }, { to: 0, duration: 1500 }],
        scale: [1, 0.4],
        duration: 1600,
        delay: () => Math.random() * 220,
      });
      anims = [tl as unknown as JSAnimation];
    } catch {
      // Never break the checkout flow if the animation engine hiccups.
    }

    const cleanup = () => {
      for (const a of anims) {
        try {
          a.cancel();
        } catch {
          a.pause();
        }
      }
      container.innerHTML = "";
    };
    const timer = window.setTimeout(cleanup, 2200);
    return () => {
      window.clearTimeout(timer);
      cleanup();
    };
  }, [active]);

  return containerRef;
}
