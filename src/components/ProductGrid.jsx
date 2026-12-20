import { useState } from "react";
import ProductCard from "./ProductCard";
import SectionHeader from "./SectionHeader";
import StockFilter from "./StockFilter";
import styles from "./ProductGrid.module.css";

// Figma: Section / Packs y cafés — grid de 4 columnas
const ProductGrid = ({ eyebrow, title, linkLabel, products, onAddToCart }) => {
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const visibleProducts = onlyAvailable ? products.filter((product) => !product.soldOut) : products;

  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <SectionHeader eyebrow={eyebrow} title={title} linkLabel={linkLabel} />
        <StockFilter checked={onlyAvailable} onChange={setOnlyAvailable} />
        <ul className={styles.grid}>
          {visibleProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </li>
          ))}
        </ul>
        {visibleProducts.length === 0 && (
          <p className={styles.empty}>No hay productos disponibles.</p>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
