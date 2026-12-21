"use client";

import { useEffect, useRef } from "react";
import { drawHeroSurface } from "./drawHeroSurface";
import styles from "./Hero.module.css";

export function HeroSurface() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;

      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.scale(canvas.width / width, canvas.height / height);
      drawHeroSurface(context, width, height);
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
      observer.disconnect();
      resolution.removeEventListener("change", watchResolution);
    };
  }, []);

  return <canvas ref={ref} className={styles.surface} aria-hidden="true" />;
}
