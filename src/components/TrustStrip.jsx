import TrustItem from "./TrustItem";
import styles from "./TrustStrip.module.css";

const TrustStrip = ({ items }) => {
  return (
    <section className={styles.strip} aria-label="Ventajas">
      <ul className={`container ${styles.list}`}>
        {items.map((item) => (
          <TrustItem key={item.label} {...item} />
        ))}
      </ul>
    </section>
  );
};

export default TrustStrip;
