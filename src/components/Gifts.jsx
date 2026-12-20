import GiftCard from "./GiftCard";
import styles from "./Gifts.module.css";

// Figma: Section / Regalos
const Gifts = ({ gifts }) => {
  return (
    <section className={styles.gifts}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}>Regalos con tu pedido</p>
          <h2 className={styles.title}>Te los llevas gratis</h2>
          <p className={styles.body}>
            Se añaden solos al carrito cuando llegas al importe. Unidades muy limitadas, ¡hasta agotar
            stock!
          </p>
        </div>
        <div className={styles.cards}>
          {gifts.map((gift) => (
            <GiftCard key={gift.name} gift={gift} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gifts;
