import Icon from "./Icon";
import CarouselArrow from "./CarouselArrow";
import styles from "./SectionHeader.module.css";

// Figma: SectionHeader — Eyebrow, Title, Link label, Show link, Show arrows
const SectionHeader = ({ eyebrow, title, linkLabel, showArrows = false, titleId }) => {
  return (
    <div className={styles.header}>
      <div className={styles.titles}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId} className={styles.title}>{title}</h2>
      </div>

      {(linkLabel || showArrows) && (
        <div className={styles.actions}>
          {linkLabel && (
            <a href="#" className={styles.link}>
              {linkLabel}
              <Icon name="arrow-right" size={18} />
            </a>
          )}
          {showArrows && (
            <div className={styles.arrows}>
              <CarouselArrow direction="left" />
              <CarouselArrow direction="right" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SectionHeader;
