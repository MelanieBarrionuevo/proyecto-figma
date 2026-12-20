import CategoryTile from "./CategoryTile";
import SectionHeader from "./SectionHeader";
import styles from "./Categories.module.css";

// Figma: Section / Todo lo que buscas
const Categories = ({ categories }) => {
  return (
    <section className="section">
      <div className={`container ${styles.inner}`}>
        <SectionHeader eyebrow="Todo lo que buscas" title="Compra por categoría" />
        <ul className={styles.tiles}>
          {categories.map((category) => (
            <li key={category.label}>
              <CategoryTile {...category} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Categories;
