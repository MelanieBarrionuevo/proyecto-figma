import { IMG } from "./images";

export const promoMessage = { icon: "gift", text: "Sticker sorpresa de regalo en pedidos +50€ · hasta agotar stock" };

export const navItems = ["Café grano y molido", "Café en cápsulas", "Packs"];

export const trustItems = [
  { icon: "coffee", label: "Café de calidad" },
  { icon: "flame", label: "Tostado en España" },
  { icon: "truck", label: "Envío en 24h" },
  { icon: "tag", label: "Ahorra 25% en Black Friday" },
];

export const gifts = [
  { name: "Stickers Sorpresa", oldPrice: 3.9, condition: "Pedidos +50€ · unidades muy limitadas", image: IMG.stickers },
  { name: "Gods Glossy Mug", oldPrice: 24, condition: "Pedidos +150€ · unidades muy limitadas", image: IMG.mug },
];

export const categories = [
  { label: "Cápsulas", image: IMG.capsules },
  { label: "Molido & Grano", image: IMG.bag },
  { label: "Matcha", image: IMG.matcha },
  { label: "Packs", image: IMG.pack },
];

export const footerColumns = [
  {
    title: "Ayuda",
    links: ["Beany's Tips (blog)", "Preguntas frecuentes", "info@beanywoodcafe.com", "Política de envíos", "Devoluciones"],
  },
  {
    title: "Legal",
    links: ["Aviso legal", "Condiciones generales de venta", "Política de cookies", "Términos del servicio", "Política de privacidad"],
  },
  {
    title: "Síguenos",
    links: ["Instagram"],
  },
];

export const payments = ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay", "PayPal", "Bizum", "Klarna"];
