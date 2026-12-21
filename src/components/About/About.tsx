import Image from "next/image";
import { resumeUrl } from "@/data/resume";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className="container" aria-labelledby="about-title">
      <div className={styles.columns}>
        <div>
          <h2 id="about-title">About me</h2>
          <Image
            className={styles.portrait}
            src="/images/portrait.webp"
            alt="Yevhen Kharchenko"
            width={240}
            height={240}
            sizes="(min-width: 60rem) 7.5rem, 6rem"
          />
          <p>
            I&apos;m a full-stack developer based in Kharkiv, Ukraine,
            specializing in TypeScript, React and Node.js.
          </p>
          <p>
            I&apos;ve been building websites and web applications commercially
            since 2024. My experience spans responsive interfaces, e-commerce,
            full-stack applications and developer tooling.
          </p>
          <p>
            I&apos;m particularly interested in performance optimization,
            automation and agentic development, exploring how AI-assisted
            workflows can improve everyday engineering.
          </p>
        </div>
        <section aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <h3>Freelance Web Developer</h3>
          <p className={styles.period}>
            <time dateTime="2024">2024</time> – Present
          </p>
          <ul>
            <li>
              Built nearly 300 landing pages from professional client designs
              since 2025.
            </li>
            <li>
              Delivered responsive websites with an emphasis on performance,
              accessibility and cross-browser compatibility.
            </li>
            <li>
              Collaborated with designers, developers, project managers and QA
              engineers on commercial projects.
            </li>
            <li>
              Developed internal tools to automate repetitive development tasks.
            </li>
          </ul>
          <a
            className={`text-link underlined arrow ${styles.download}`}
            href={resumeUrl}
            download
          >
            Download resume
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 2v8m-3-3 3 3 3-3M2 10v4h12v-4" />
            </svg>
          </a>
        </section>
      </div>
    </section>
  );
}
