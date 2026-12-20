import CategoryTile from "./CategoryTile";
import Section from "./Section";
import styles from "./Categories.module.css";

// Figma: Section / Todo lo que buscas
const Categories = ({ categories }) => {
  return (
    <Section eyebrow="Todo lo que buscas" title="Compra por categoría">
      <ul className={styles.tiles}>
        {categories.map((category) => (
          <li key={category.label}>
            <CategoryTile {...category} />
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Categories;
