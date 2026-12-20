import ProductCard from "./ProductCard";
import Section from "./Section";
import styles from "./BestSellers.module.css";

// Figma: Section / Lo más vendido — carrusel de productos
const BestSellers = ({ products, onAddToCart }) => {
  return (
    <Section eyebrow="Los favoritos del club" title="Lo más vendido" linkLabel="Ver todo" showArrows>
      <ul className={styles.track}>
        {products.map((product) => (
          <li key={product.id} className={styles.slide}>
            <ProductCard product={product} onAddToCart={onAddToCart} />
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default BestSellers;
