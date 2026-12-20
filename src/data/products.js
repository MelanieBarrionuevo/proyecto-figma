import { IMG } from "./images";

export const bestSellers = [
  { id: "french-vanilla", name: "French Vanilla", price: 7.9, image: IMG.capsules, imageBg: "butter", badge: { type: "new", label: "Nuevo" } },
  { id: "specialty-beany", name: "Specialty Beany", price: 10, oldPrice: 12.9, image: IMG.bag, badge: { type: "sale", label: "-22%" } },
  { id: "original-classic", name: "Original Classic", price: 8, oldPrice: 8.5, image: IMG.bag, badge: { type: "sale", label: "-6%" } },
  { id: "cloudy-beany", name: "Cloudy Beany", price: 9.5, oldPrice: 9.9, image: IMG.bag, badge: { type: "sale", label: "-4%" } },
  { id: "working-beany", name: "Working Beany", price: 7.9, image: IMG.capsules, imageBg: "butter" },
  { id: "party-mix", name: "Party Mix", price: 29.9, image: IMG.pack },
  { id: "matcha-beany", name: "Matcha Beany", price: 26, image: IMG.matcha },
  { id: "bestseller-mix", name: "Bestseller Mix", price: 29.9, image: IMG.pack },
];

export const packs = [
  { id: "bestseller-mix", name: "Bestseller Mix", price: 29.9, image: IMG.pack },
  { id: "super-party-mix", name: "Super Party Mix", price: 45.9, image: IMG.pack, badge: { type: "sale", label: "Top" } },
  { id: "triple-mix", name: "Triple Mix", price: 25.5, image: IMG.pack },
  { id: "24-7-mix", name: "24/7 Mix", price: 25, image: IMG.pack },
  { id: "double-trouble-mix", name: "Double Trouble Mix", price: 34, image: IMG.pack },
  { id: "lo-fi-mix", name: "Lo-Fi Mix", price: 29.9, image: IMG.pack },
  { id: "party-mix", name: "Party Mix", price: 29.9, image: IMG.pack },
  { id: "pack-bunny-beany", name: "Pack Bunny Beany", price: 29.9, image: IMG.pack, soldOut: true },
];
