import FooterLink from "./FooterLink";
import Icon from "./Icon";
import Logo from "./Logo";
import PaymentBadge from "./PaymentBadge";
import styles from "./Footer.module.css";

// Figma: Footer
const Footer = ({ columns, payments }) => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo tone="light" />
            <p className={styles.tagline}>
              Tienda online de café de especialidad y cápsulas, con tostado en España y envío a tu
              puerta.
            </p>
          </div>

          <div className={styles.columns}>
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className={styles.column}>
                <p className={styles.columnTitle}>{column.title}</p>
                <ul className={styles.links}>
                  {column.links.map((label) => (
                    <li key={label}>
                      <FooterLink label={label} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.bottom}>
          <div className={styles.left}>
            <span className={styles.country}>
              <Icon name="globe" size={16} />
              España (EUR €)
              <Icon name="chevron-down" size={16} />
            </span>
            <p className={styles.copyright}>© 2026 Beanywood · Desarrollado con Shopify</p>
          </div>
          <ul className={styles.payments} aria-label="Métodos de pago">
            {payments.map((p) => (
              <PaymentBadge key={p} label={p} />
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
