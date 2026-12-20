import Icon from "./Icon";
import styles from "./NavItem.module.css";

// Figma: NavItem — State = Default | Hover (:hover)
const NavItem = ({ label, hasDropdown = true }) => {
  return (
    <a href="#" className={styles.item}>
      <span className={styles.row}>
        {label}
        {hasDropdown && <Icon name="chevron-down" size={16} />}
      </span>
      <span className={styles.underline} />
    </a>
  );
};

export default NavItem;
