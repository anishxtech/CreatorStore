export function formatRs(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-NP")}`;
}

export function discountPercent(price: number, compareAt?: number): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
