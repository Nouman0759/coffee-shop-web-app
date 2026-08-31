/** Formats a number as a USD price string, e.g. 8 -> "$8.00" */
export function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

/** Joins class name fragments, skipping falsy values. */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
