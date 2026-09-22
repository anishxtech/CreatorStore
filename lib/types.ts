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

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "shipped"
  | "delivered";

export type PlacedOrder = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    notes?: string;
  };
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
};
