"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Hero ambience — a lightweight three.js scene of drifting dust motes and a
 * soft brass glow plane behind the hero sofa. Uses bare three.js (no R3F) so
 * the effect is fully controlled and disposed deterministically.
 *
 * Graceful fallbacks:
 *  - no WebGL context  → renders a pure CSS radial glow (see HeroScene)
 *  - prefers-reduced-motion → renders the same static CSS glow
 *  - unmount → renderer, geometries and materials fully disposed
 */
export function HeroParticleField() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // External capability probe (user motion preference) → render fallback.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      if (!renderer.getContext()) throw new Error("no gl context");
    } catch {
      setFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 9;

    let dispose = () => {};

    try {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block;";

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = mount;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(1, h);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      // Dust motes
      const COUNT = 220;
      const positions = new Float32Array(COUNT * 3);
      const seeds = new Float32Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
        seeds[i] = Math.random() * Math.PI * 2;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: 0xdab982,
        size: 0.055,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      // Soft brass glow plane
      const glowGeo = new THREE.PlaneGeometry(16, 10);
      const glowMat = new THREE.MeshBasicMaterial({
        color: 0x30261a,
        transparent: true,
        opacity: 0.5,
      });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.set(1.5, 0.5, -4);
      scene.add(glow);

      let raf = 0;
      let t = 0;
      const target = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        const rect = mount.getBoundingClientRect();
        target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const animateFrame = () => {
        t += 0.004;
        const arr = geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < COUNT; i++) {
          const s = seeds[i];
          arr.setY(i, arr.getY(i) + Math.sin(t * 2 + s) * 0.0022);
          arr.setX(i, arr.getX(i) + Math.cos(t * 1.4 + s) * 0.0016);
        }
        arr.needsUpdate = true;
        points.rotation.y += (target.x * 0.08 - points.rotation.y) * 0.03;
        points.rotation.x += (-target.y * 0.05 - points.rotation.x) * 0.03;
        glow.rotation.z = Math.sin(t * 0.3) * 0.08;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(animateFrame);
      };
      animateFrame();

      const onVisibility = () => {
        if (document.hidden) {
          cancelAnimationFrame(raf);
        } else {
          raf = requestAnimationFrame(animateFrame);
        }
      };
      document.addEventListener("visibilitychange", onVisibility);

      dispose = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        document.removeEventListener("visibilitychange", onVisibility);
        ro.disconnect();
        geometry.dispose();
        material.dispose();
        glowGeo.dispose();
        glowMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    } catch {
      setFailed(true);
    }

    return () => dispose();
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {failed && (
        <div
          className="absolute inset-0 motion-safe:animate-[ambient-drift_18s_ease-in-out_infinite_alternate]"
          style={{
            background:
              "radial-gradient(42% 36% at 62% 44%, rgba(218,185,130,0.14), transparent 70%), radial-gradient(30% 26% at 30% 70%, rgba(77,158,131,0.08), transparent 70%)",
            backgroundSize: "180% 180%",
          }}
        />
      )}
    </div>
  );
}
