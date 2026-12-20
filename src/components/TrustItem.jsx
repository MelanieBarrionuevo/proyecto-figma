import Icon from "./Icon";
import styles from "./TrustItem.module.css";

// Figma: TrustItem — props Label, Icon
const TrustItem = ({ icon, label }) => {
  return (
    <li className={styles.item}>
      <span className={styles.icon}>
        <Icon name={icon} size={22} />
      </span>
      {label}
    </li>
  );
};

export default TrustItem;
