import { HeroSurface } from "./HeroSurface";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.section} aria-labelledby="hero-title">
      <HeroSurface />
      <div className={`container ${styles.hero}`}>
        <p className={styles.role}>Full-Stack Developer</p>
        <h1 id="hero-title">Yevhen Kharchenko</h1>
        <p className={styles.description}>
          I build fast, accessible web applications with TypeScript, React, and
          Node.js.
        </p>
        <div className={styles.actions}>
          <a className={`tactile arrow ${styles.work}`} href="#work">
            View work
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
              <path d="M8 2v12m-5-5 5 5 5-5" />
            </svg>
          </a>
          <a className={`text-link arrow ${styles.contact}`} href="#contact">
            Get in touch
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
