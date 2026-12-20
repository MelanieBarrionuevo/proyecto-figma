const formatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

const formatPrice = (price) => formatter.format(price);

export default formatPrice;
