import Icon from "./Icon";
import styles from "./CarouselArrow.module.css";

// Figma: CarouselArrow — Direction = Left | Right, State = Default | Hover (:hover)
const CarouselArrow = ({ direction = "right" }) => {
  return (
    <button type="button" className={styles.arrow} aria-label={direction === "left" ? "Anterior" : "Siguiente"}>
      <Icon name={direction === "left" ? "chevron-left" : "chevron-right"} size={20} />
    </button>
  );
};

export default CarouselArrow;
