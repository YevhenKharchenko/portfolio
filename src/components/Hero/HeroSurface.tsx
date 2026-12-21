"use client";

import { useEffect, useRef } from "react";
import { createHeroSurface } from "./drawHeroSurface";
import styles from "./Hero.module.css";

// Exponential time constants in milliseconds.
const motion = { follow: 36, engage: 43, recover: 85 };

function damp(
  value: number,
  target: number,
  dt: number,
  time: number,
  epsilon: number,
) {
  const remaining = (value - target) * Math.exp(-dt / time);
  return Math.abs(remaining) < epsilon ? target : target + remaining;
}

export function HeroSurface() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const hero = canvas?.parentElement;
    if (!canvas || !context || !hero) return;

    const interactive = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let surface: ReturnType<typeof createHeroSurface> | undefined;
    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    let strength = 0;
    let engaged = false;

    function tick(now: number) {
      frame = 0;
      // Input can arrive after the timestamp of the frame being dispatched.
      const dt = Math.min(50, Math.max(0, now - lastTime));
      if (dt) lastTime = now;
      const target = engaged ? 1 : 0;
      strength = damp(
        strength,
        target,
        dt,
        engaged ? motion.engage : motion.recover,
        0.005,
      );
      x = damp(x, targetX, dt, motion.follow, 0.1);
      y = damp(y, targetY, dt, motion.follow, 0.1);
      if (dt) surface?.draw(x, y, strength);
      if (
        strength !== target ||
        (engaged && (x !== targetX || y !== targetY))
      ) {
        frame = requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function release() {
      if (!engaged) return;
      engaged = false;
      window.removeEventListener("scroll", release);
      schedule();
    }

    function reset() {
      window.removeEventListener("scroll", release);
      cancelAnimationFrame(frame);
      frame = 0;
      engaged = false;
      if (strength) surface?.draw();
      strength = 0;
    }

    const track = (event: PointerEvent) => {
      if (!visible || document.hidden || !interactive.matches || !surface)
        return;
      if (event.pointerType === "touch") return release();

      const rect = canvas.getBoundingClientRect();
      const nextX = event.clientX - rect.left;
      const nextY = event.clientY - rect.top;
      if (!surface.near(nextX, nextY)) return release();
      if (engaged && targetX === nextX && targetY === nextY) return;

      targetX = nextX;
      targetY = nextY;
      if (!strength) {
        x = targetX;
        y = targetY;
      }
      if (!engaged) {
        // A stationary pointer no longer identifies the same spot after scrolling.
        window.addEventListener("scroll", release, {
          once: true,
          passive: true,
        });
      }
      engaged = true;
      schedule();
    };

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) reset();
    });
    visibility.observe(canvas);
    hero.addEventListener("pointermove", track);
    hero.addEventListener("pointerleave", release);
    hero.addEventListener("pointercancel", release);
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", reset);
    interactive.addEventListener("change", reset);

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;

      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.scale(canvas.width / width, canvas.height / height);
      surface = createHeroSurface(context, width, height);
      surface.draw(x, y, strength);
      release();
    });

    let resolution: MediaQueryList;
    const watchResolution = () => {
      resolution = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      resolution.addEventListener("change", watchResolution, { once: true });
      // Re-observe to pick up a new DPR even when the CSS box is unchanged.
      observer.disconnect();
      observer.observe(canvas);
    };
    watchResolution();

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      hero.removeEventListener("pointermove", track);
      hero.removeEventListener("pointerleave", release);
      hero.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", release);
      window.removeEventListener("scroll", release);
      document.removeEventListener("visibilitychange", reset);
      interactive.removeEventListener("change", reset);
      observer.disconnect();
      resolution.removeEventListener("change", watchResolution);
    };
  }, []);

  return <canvas ref={ref} className={styles.surface} aria-hidden="true" />;
}
