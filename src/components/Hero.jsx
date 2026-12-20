import Button from "./Button";
import Icon from "./Icon";
import styles from "./Hero.module.css";

// Figma: Hero / Black Friday
const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <Icon name="flame" size={16} />
            Black Friday · hasta agotar stock
          </p>
          <h1 className={styles.title}>Ahorra un 25% en tu café favorito</h1>
          <p className={styles.subtitle}>
            Café de especialidad, molido, en grano y cápsulas compatibles. Tostado en España y en tu
            puerta en 24h.
          </p>
          <div className={styles.ctas}>
            <Button variant="light">
              Comprar ofertas
            </Button>
            <Button variant="ghost" showIcon={false}>
              Ver packs
            </Button>
          </div>
        </div>

        <div className={styles.art} aria-hidden="true">
          <span className={styles.circle} />
          <img src="/images/capsules.svg" alt="" className={styles.capsules} />
          <img src="/images/bag.svg" alt="" className={styles.bag} />
          <img src="/images/mug.svg" alt="" className={styles.mug} />
          <span className={styles.sticker}>
            <strong>-25%</strong>
            <small>en todo</small>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
