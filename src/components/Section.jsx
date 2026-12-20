import { useId } from "react";
import SectionHeader from "./SectionHeader";
import styles from "./Section.module.css";

const Section = ({ eyebrow, title, linkLabel, showArrows = false, className = "", children }) => {
  const titleId = useId();

  return (
    <section className={`section ${className}`} aria-labelledby={titleId}>
      <div className={`container ${styles.inner}`}>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          linkLabel={linkLabel}
          showArrows={showArrows}
          titleId={titleId}
        />
        {children}
      </div>
    </section>
  );
};

export default Section;