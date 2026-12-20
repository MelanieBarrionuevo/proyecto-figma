import { useEffect, useState } from "react";
import PromoBar from "./components/PromoBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import BestSellers from "./components/BestSellers";
import Gifts from "./components/Gifts";
import ProductGrid from "./components/ProductGrid";
import Categories from "./components/Categories";
import Footer from "./components/Footer";
import { categories, footerColumns, gifts, navItems, payments, promoMessage, trustItems } from "./data/home";
import { bestSellers, packs } from "./data/products";
import "./App.css";
import { loadCart, saveCart } from "./data/storage";

const App = () => {
  const [cart, setCart] = useState(() => loadCart([]));
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    document.title = `Beanywood Café - ${cartCount} productos en el carrito`;
  }, [cartCount]);

  const handleAddToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    const nextCart = existingItem
      ? cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [...cart, { ...product, quantity: 1 }];

    setCart(nextCart);
    saveCart(nextCart);
  };

  return (
    <>
      <div className="top">
        <PromoBar message={promoMessage} />
        <Header navItems={navItems} cartCount={cartCount} />
      </div>

      <main>
        <Hero />
        <TrustStrip items={trustItems} />
        <BestSellers products={bestSellers} onAddToCart={handleAddToCart} />
        <Gifts gifts={gifts} />
        <ProductGrid eyebrow="Ahorra con packs" title="Packs y cafés" linkLabel="Ver todos los packs" products={packs} onAddToCart={handleAddToCart} />
        <Categories categories={categories} />
      </main>

      <Footer columns={footerColumns} payments={payments} />
    </>
  );
};

export default App;
