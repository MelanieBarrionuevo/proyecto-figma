import styles from "./StockFilter.module.css";

const StockFilter = ({ checked, onChange }) => {
  return (
    <label className={styles.filter}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      Ver solo productos disponibles
    </label>
  );
};

export default StockFilter;
