import Icon from "./Icon";
import styles from "./CategoryTile.module.css";

// Figma: CategoryTile — State = Default | Hover (:hover), props Label, Image
const CategoryTile = ({ label, image, href = "#" }) => {
  return (
    <a href={href} className={styles.tile}>
      <img src={image} alt="" className={styles.image} />
      <span className={styles.row}>
        <span className={styles.label}>{label}</span>
        <span className={styles.arrow}>
          <Icon name="arrow-right" size={20} />
        </span>
      </span>
    </a>
  );
};

export default CategoryTile;
