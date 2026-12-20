import { useState } from "react";
import ProductCard from "./ProductCard";
import Section from "./Section";
import StockFilter from "./StockFilter";
import styles from "./ProductGrid.module.css";

// Figma: Section / Packs y cafés — grid de 4 columnas
const ProductGrid = ({ eyebrow, title, linkLabel, products, onAddToCart }) => {
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const visibleProducts = onlyAvailable ? products.filter((product) => !product.soldOut) : products;

  return (
    <Section eyebrow={eyebrow} title={title} linkLabel={linkLabel} className={styles.section}>
      <StockFilter checked={onlyAvailable} onChange={setOnlyAvailable} />
      <div>
        <ul className={styles.grid}>
          {visibleProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </li>
          ))}
        </ul>
        <p className={styles.empty} aria-live="polite">
          {visibleProducts.length === 0 && "No hay productos disponibles."}
        </p>
      </div>
    </Section>
  );
};

export default ProductGrid;
