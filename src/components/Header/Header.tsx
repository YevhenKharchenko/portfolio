import { resumeUrl } from "@/data/resume";
import { StickyHeader } from "./StickyHeader";
import styles from "./Header.module.css";

export function Header() {
  return (
    <StickyHeader>
      <nav className={`container ${styles.nav}`} aria-label="Primary">
        <a className="text-link" href="#work">
          Work
        </a>
        <a className="text-link" href="#about">
          About
        </a>
        <a className="text-link" href="#contact">
          Contact
        </a>
        <a
          className={`tactile arrow ${styles.resume}`}
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Resume (PDF, opens in a new tab)"
        >
          Resume
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M3.5 12.5 12 4M4.5 4H12v7.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </nav>
    </StickyHeader>
  );
}
