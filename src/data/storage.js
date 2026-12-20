const STORAGE_KEY = "beanywood:cart";

const isCartItem = (item) =>
  item !== null &&
  typeof item === "object" &&
  typeof item.id === "string" &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0;

export const loadCart = (fallback = []) => {
  const savedCart = localStorage.getItem(STORAGE_KEY);

  if (savedCart === null) {
    return fallback;
  }

  try {
    const cart = JSON.parse(savedCart);
    return Array.isArray(cart) && cart.every(isCartItem) ? cart : fallback;
  } catch (error) {
    if (error instanceof SyntaxError) {
      return fallback;
    }

    throw error;
  }
};

export const saveCart = (cart) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
};
