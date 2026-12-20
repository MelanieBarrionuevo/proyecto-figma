import ProductCard from "./ProductCard";
import SectionHeader from "./SectionHeader";
import styles from "./BestSellers.module.css";

// Figma: Section / Lo más vendido — carrusel de productos
const BestSellers = ({ products, onAddToCart }) => {
  return (
    <section className="section">
      <div className={`container ${styles.inner}`}>
        <SectionHeader eyebrow="Los favoritos del club" title="Lo más vendido" linkLabel="Ver todo" showArrows />
        <ul className={styles.track}>
          {products.map((product) => (
            <li key={product.id} className={styles.slide}>
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BestSellers;
