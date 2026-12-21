import styles from "./Footer.module.css";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="container">
      <div className={styles.row}>
        <p>© {year} Yevhen Kharchenko</p>
        <a href="#main">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
