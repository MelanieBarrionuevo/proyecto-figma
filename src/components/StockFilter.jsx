import { useId } from "react";
import styles from "./StockFilter.module.css";

const StockFilter = ({ checked, onChange }) => {
  const id = useId();

  return (
    <div className={styles.filter}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <label htmlFor={id}>Ver solo productos disponibles</label>
    </div>
  );
};

export default StockFilter;
