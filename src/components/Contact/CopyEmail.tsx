"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Contact.module.css";

const failure = "Copy failed. Select the email manually.";

export function CopyEmail({ email }: { email: string }) {
  const [button, setButton] = useState<HTMLButtonElement | null>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      window.clearTimeout(timer.current);
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        ref={setButton}
        className={`tactile ${styles.copy}`}
        type="button"
        disabled={!button}
        aria-label="Copy email address"
        onClick={copy}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
          <path opacity={status === "copied" ? 1 : 0} d="m4 12 5 5L20 6" />
          <g opacity={status === "copied" ? 0 : 1}>
            <rect x="8" y="8" width="13" height="13" rx="3" />
            <path d="M15 5V4a1 1 0 0 0-1-1H6a3 3 0 0 0-3 3v8a1 1 0 0 0 1 1h1" />
          </g>
        </svg>
      </button>
      <span
        aria-hidden="true"
        className={`${styles.feedback} ${styles.reserve}`}
      >
        {failure}
      </span>
      <span className={styles.feedback} aria-live="polite">
        {status === "copied" && "Email copied"}
        {status === "failed" && failure}
      </span>
    </>
  );
}
