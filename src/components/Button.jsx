import Icon from "./Icon";
import styles from "./Button.module.css";

// Figma: Button — Type = Primary | Secondary | Light (+ "ghost" para fondos rojos)
const Button = ({ children, variant = "primary", showIcon = true, fullWidth = false, className = "", type = "button", ...rest }) => {
  const classes = [styles.button, styles[variant], fullWidth ? styles.full : "", className].join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      {children}
      {showIcon && <Icon name="arrow-right" size={18} />}
    </button>
  );
};

export default Button;
