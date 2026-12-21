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
    const links = Array.from(
      header.current!.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    );
    const sections = links.map((link) => document.querySelector(link.hash)!);
    const visible = new Set<Element>();
    let current: HTMLAnchorElement | undefined;
    let atBottom = false;
    let headerHeight = 0;
    let readingLine: IntersectionObserver | undefined;

    function updateCurrent() {
      // Prefer the later section when both edges touch the reading line.
      const next = atBottom
        ? links.at(-1)
        : links.findLast((_, index) => visible.has(sections[index]));
      if (next === current) return;
      current?.removeAttribute("aria-current");
      next?.setAttribute("aria-current", "location");
      current = next;
    }

    function observeSections() {
      readingLine?.disconnect();
      visible.clear();
      const gap = parseFloat(getComputedStyle(sections[0]).scrollMarginTop);
      const offset = Math.ceil(headerHeight + gap);
      // Allow two pixels for fractional header heights and anchor rounding.
      const bottom = Math.max(0, window.innerHeight - offset - 2);
      readingLine = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          }
          updateCurrent();
        },
        { rootMargin: `-${offset}px 0px -${bottom}px 0px` },
      );
      for (const section of sections) readingLine.observe(section);
    }

    // Short contact sections can reach the page end before the reading line.
    const end = new IntersectionObserver(
      ([entry]) => {
        atBottom = entry.intersectionRatio >= 1;
        updateCurrent();
      },
      { threshold: 1, rootMargin: "0px 0px 2px" },
    );
    end.observe(document.querySelector("footer")!);
    window.addEventListener("resize", observeSections);
    const resize = new ResizeObserver(([entry]) => {
      headerHeight = entry.borderBoxSize[0].blockSize;
      observeSections();
      root.style.setProperty("--header-offset", `${headerHeight}px`);
    });
    resize.observe(header.current!, { box: "border-box" });

    return () => {
      observer.disconnect();
      resize.disconnect();
      readingLine?.disconnect();
      end.disconnect();
      window.removeEventListener("resize", observeSections);
      current?.removeAttribute("aria-current");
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
