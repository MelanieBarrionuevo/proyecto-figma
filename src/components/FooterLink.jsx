import styles from "./FooterLink.module.css";

// Figma: FooterLink — State = Default | Hover (:hover)
const FooterLink = ({ label, href = "#" }) => {
  return (
    <a href={href} className={styles.link}>
      {label}
    </a>
  );
};

export default FooterLink;
