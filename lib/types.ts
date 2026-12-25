export type ProductVariant = {
  id: string;
  name: string;
  price: number;
  compareAt?: number;
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  badge?: string;
  featured?: boolean;
  featuredTitle?: string;
  featuredBlurb?: string;
  /** Mood photo for the home page only; not a picture of the product itself. */
  featuredImage?: string;
  images: string[];
  highlights: string[];
  variants: ProductVariant[];
  category: string;
};

export type CartItem = {
  productId: string;
  productSlug: string;
  productName: string;
  variantId: string;
  variantName: string;
  price: number;
  compareAt?: number;
  image: string;
  quantity: number;
};

export type Customer = {
  name: string;
  phone: string;
  address: string;
  city: string;
  notes?: string;
};

export type Order = {
  id: string;
  customer: Customer;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
};
