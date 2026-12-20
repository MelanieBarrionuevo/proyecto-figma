import Badge from "./Badge";
import Button from "./Button";
import formatPrice from "../utils/formatPrice";
import styles from "./ProductCard.module.css";

// Figma: ProductCard — State = Default | Hover (:hover) | SoldOut (prop soldOut)
const ProductCard = ({ product, onAddToCart }) => {
  const soldOut = product.soldOut;
  const { name, price, oldPrice, badge, image, imageBg} = product;
  return (
    <article className={`${styles.card} ${soldOut ? styles.soldOut : ""}`}>
      <div className={`${styles.image} ${imageBg ? styles[imageBg] : ""}`}>
        <img src={image} alt={name} loading="lazy" />
        {soldOut ? (
          <Badge type="soldOut" className={styles.badge}>Agotado</Badge>
        ) : (
          badge && (
            <Badge type={badge.type} className={styles.badge}>
              {badge.label}
            </Badge>
          )
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.prices}>
          <span className={styles.price}>{formatPrice(price)}</span>
          {oldPrice && <s className={styles.old}>{formatPrice(oldPrice)}</s>}
        </p>
        <Button
          variant={soldOut ? "secondary" : "primary"}
          showIcon={false}
          fullWidth
          className={styles.cta}
          onClick={() => onAddToCart(product)}
          aria-label={soldOut ? `Avísame cuando haya ${name}` : `Añadir ${name} al carrito`}
          disabled={soldOut}
        >
          {soldOut ? "Avísame" : "Añadir al carrito"}
        </Button>
      </div>
    </article>
  );
};

export default ProductCard;
