export const formatCurrency = (amount, currency = "USD") => {
  return new Intl.NumberFormat("es-US", {
    style: "currency",
    currency,
  }).format(amount);
};

export const calcDiscount = (original, current) => {
  return Math.round(((original - current) / original) * 100);
};