import Icon from "./Icon";
import styles from "./PromoBar.module.css";

// Figma: PromoBar — barra de anuncios superior
const PromoBar = ({ message }) => {
  return (
    <div className={styles.bar}>
      <p className={styles.message}>
        <Icon name={message.icon} size={16} className={styles.icon} />
        {message.text}
      </p>
    </div>
  );
};

export default PromoBar;
