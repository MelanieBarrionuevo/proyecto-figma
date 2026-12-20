import Badge from "./Badge";
import formatPrice from "../utils/formatPrice";
import styles from "./GiftCard.module.css";

// Figma: GiftCard — Name, Old price, Condition, Image
const GiftCard = ({ gift }) => {
  return (
    <article className={styles.card}>
      <div className={styles.image}>
        <img src={gift.image} alt={gift.name} />
      </div>
      <div className={styles.info}>
        <Badge type="gift">¡Los tienes!</Badge>
        <h3 className={styles.name}>{gift.name}</h3>
        <p className={styles.prices}>
          <span className={styles.price}>{formatPrice(0)}</span>
          <s className={styles.old}>{formatPrice(gift.oldPrice)}</s>
        </p>
        <p className={styles.condition}>{gift.condition}</p>
      </div>
    </article>
  );
};

export default GiftCard;
