"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Header.module.css";

export function StickyHeader({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting);
    });
    observer.observe(marker.current!);
    const root = document.documentElement;
    const resize = new ResizeObserver(([entry]) => {
      root.style.setProperty(
        "--header-offset",
        `${entry.borderBoxSize[0].blockSize}px`,
      );
    });
    resize.observe(header.current!, { box: "border-box" });

    return () => {
      observer.disconnect();
      resize.disconnect();
      root.style.removeProperty("--header-offset");
    };
  }, []);

  return (
    <>
      <div ref={marker} className={styles.marker} aria-hidden="true" />
      <header ref={header} className={styles.header} data-scrolled={scrolled}>
        {children}
      </header>
    </>
  );
}
