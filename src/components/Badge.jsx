import styles from "./Badge.module.css";

// Figma: Badge — Type = Sale | SoldOut | New | Gift
const Badge = ({ type = "sale", children, className = "" }) => {
  return <span className={`${styles.badge} ${styles[type]} ${className}`}>{children}</span>;
};

export default Badge;
