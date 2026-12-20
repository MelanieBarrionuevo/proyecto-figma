import styles from "./Logo.module.css";

// Figma: Logo — tone "dark" (header) | "light" (footer)
const Logo = ({ tone = "dark", href = "#" }) => {
  return (
    <a href={href} className={`${styles.logo} ${tone === "light" ? styles.light : ""}`} aria-label="Beanywood Café, inicio">
      <span className={styles.wordmark}>Beanywood</span>
      <span className={styles.tag}>café</span>
    </a>
  );
};

export default Logo;
