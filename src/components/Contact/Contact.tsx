import { CopyEmail } from "./CopyEmail";
import styles from "./Contact.module.css";

const email = "evgenvalerych@gmail.com";

export function Contact() {
  return (
    <section id="contact" className="container" aria-labelledby="contact-title">
      <div className={styles.contact}>
        <h2 id="contact-title">Let&apos;s work together.</h2>
        <p className={styles.availability}>
          Open to full-time opportunities and freelance projects.
        </p>
        <div className={styles.email}>
          <a href={`mailto:${email}`}>{email}</a>
          <CopyEmail email={email} />
        </div>
        <div className={styles.social}>
          <a href="https://github.com/YevhenKharchenko">
            GitHub <Arrow />
          </a>
          <a href="https://www.linkedin.com/in/yevhen-kharchenko/">
            LinkedIn <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
      <path d="M3 13 13 3M4 3h9v9" />
    </svg>
  );
}
