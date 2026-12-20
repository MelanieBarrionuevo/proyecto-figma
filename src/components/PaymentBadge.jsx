import styles from "./PaymentBadge.module.css";

// Figma: PaymentBadge — reemplazar por el logo SVG de cada método si lo tienes
const PaymentBadge = ({ label }) => {
  return <li className={styles.badge}>{label}</li>;
};

export default PaymentBadge;
