import Icon from "./Icon";
import Logo from "./Logo";
import NavItem from "./NavItem";
import styles from "./Header.module.css";

// Figma: Header — Logo + Nav (Café grano y molido · Café en cápsulas · Packs) + acciones
const Header = ({ navItems, cartCount = 0 }) => {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav aria-label="Principal">
          <ul className={styles.nav}>
            {navItems.map((label) => (
              <li key={label}>
                <NavItem label={label} />
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <span className={styles.iconButton} aria-label="Buscar">
            <Icon name="search" size={22} />
          </span>
          <span className={styles.iconButton} aria-label="Mi cuenta">
            <Icon name="user" size={22} />
          </span>
          <span className={styles.iconButton} aria-label="Carrito">
            <Icon name="bag" size={22} />
            <span className={styles.count}>{cartCount}</span>
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
