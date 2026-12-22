"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./Footer.module.css";

function returnToTop(event: MouseEvent<HTMLElement>) {
  if (
    event.currentTarget instanceof HTMLAnchorElement &&
    (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
  )
    return;

  event.preventDefault();
  const url = new URL(window.location.href);
  url.hash = "";
  window.history.replaceState(window.history.state, "", url);
  document.getElementById("main")?.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}

export function BackToTop() {
  const start = useRef<HTMLSpanElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const floating = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const blocked = new Set<Element>();
    function update(entries: IntersectionObserverEntry[]) {
      for (const entry of entries) {
        if (entry.isIntersecting) blocked.add(entry.target);
        else blocked.delete(entry.target);
      }
      setVisible(blocked.size === 0);
    }

    const limits = new IntersectionObserver(update);
    limits.observe(start.current!);
    limits.observe(link.current!);

    // Restrict collision checks to the fixed button's footprint.
    const slot = floating.current!;
    const controls = document.querySelectorAll("main a, main button");
    let collisions: IntersectionObserver;
    function observeControls() {
      collisions?.disconnect();
      const { offsetTop: top, offsetLeft: left } = slot;
      const right =
        document.documentElement.clientWidth - left - slot.offsetWidth;
      const bottom = window.innerHeight - top - slot.offsetHeight;
      collisions = new IntersectionObserver(update, {
        rootMargin: `${6 - top}px ${6 - right}px ${6 - bottom}px ${6 - left}px`,
      });
      controls.forEach((control) => collisions.observe(control));
    }
    observeControls();
    window.addEventListener("resize", observeControls);
    return () => {
      window.removeEventListener("resize", observeControls);
      limits.disconnect();
      collisions.disconnect();
    };
  }, []);

  return (
    <>
      <span className={styles.start} ref={start} aria-hidden="true" />
      <span className={styles.floating} ref={floating} inert={!visible}>
        <button
          type="button"
          tabIndex={-1}
          className={`tactile ${styles.top}`}
          onClick={returnToTop}
          aria-label="Back to top"
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 16V4m-6 6 6-6 6 6" />
          </svg>
        </button>
      </span>
      <a
        ref={link}
        className="text-link arrow"
        href="#main"
        onClick={returnToTop}
      >
        Back to top <span aria-hidden="true">↑</span>
      </a>
    </>
  );
}
