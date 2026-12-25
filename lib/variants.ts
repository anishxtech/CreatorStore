import type { Product, ProductVariant } from "./types";

const COLOR_MAP: Record<string, string> = {
  black: "#1a1a1a",
  white: "#f4f4f4",
  pink: "#f0a0c0",
  purple: "#8b6bc4",
  blue: "#4a90c8",
  silver: "#c0c4c8",
  rgb: "#7dd3c0",
};

export function swatchColor(name: string): string {
  const lower = name.toLowerCase();
  for (const [key, value] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) return value;
  }
  return "#6b7c74";
}

/** Every color first, then any extra photos of the product. */
export function galleryImages(product: Product): string[] {
  return [
    ...new Set([...product.variants.map((v) => v.image), ...product.images]),
  ];
}

export function pricesMatch(variants: ProductVariant[]): boolean {
  if (variants.length <= 1) return true;
  const first = variants[0];
  return variants.every(
    (v) => v.price === first.price && v.compareAt === first.compareAt,
  );
}
