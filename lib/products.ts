import type { Product } from "./types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "pro-phone-tripod",
    name: "Pro Phone Tripod",
    tagline: "360° Rotation | Extends to 62 inches | Travel-ready",
    description:
      "Whether you're filming reels, going live, or shooting product photos, the Pro Phone Tripod is your all-in-one stand. Adjustable height, solid grip, and a universal phone mount for creators on the move.",
    badge: "Latest Upgrade",
    featured: true,
    featuredTitle: "Phone Tripod",
    featuredImage: "/home/tripod-field.jpg",
    featuredBlurb:
      "Sturdy, lightweight, and adjustable tripod designed for creators. Perfect for mobile photography and live streaming.",
    images: [
      "/products/tripod-black.jpg",
      "/products/tripod-2.svg",
    ],
    highlights: [
      "360° Rotation for any angle",
      "Extends up to 62 inches",
      "Rock-solid stability",
      "Universal phone compatibility",
    ],
    category: "Tripods",
    variants: [
      {
        id: "p1-v1",
        name: "Black / Silver",
        price: 3900,
        compareAt: 5500,
        image: "/products/tripod-black.jpg",
      },
      {
        id: "p1-v2",
        name: "White",
        price: 3900,
        compareAt: 5500,
        image: "/products/tripod-2.svg",
      },
    ],
  },
  {
    id: "p2",
    slug: "rgb-selfie-light",
    name: "RGB Selfie Light",
    tagline: "120 LEDs | Dual-tone + RGB | 3000 mAh battery",
    description:
      "Create stunning visuals with 120 LEDs, dual-tone lighting, and full RGB modes. Clip it on, charge once, and shoot all day—ideal for creators who care about light.",
    badge: "RGB",
    featured: true,
    featuredTitle: "Selfie Light",
    featuredImage: "/home/panel-light.jpg",
    featuredBlurb:
      "Create stunning visuals with 120 LEDs, dual-tone lighting, and our new RGB Edition. Perfect for professional creators!",
    images: [
      "/products/selfie-light-black.jpg",
    ],
    highlights: [
      "120 high-output LEDs",
      "Warm, cool, and RGB modes",
      "Built-in 3000 mAh battery",
      "Clip-on or stand mount",
    ],
    category: "Lights",
    variants: [
      {
        id: "p2-v1",
        name: "Black / RGB",
        price: 4500,
        compareAt: 6000,
        image: "/products/selfie-light-black.jpg",
      },
    ],
  },
  {
    id: "p3",
    slug: "metal-studio-tripod",
    name: "Metal Studio Tripod",
    tagline: "Heavy-duty frame | Precision height lock",
    description:
      "A metal-framed tripod built for desk and floor shoots. Stable legs, smooth height adjustment, and a secure phone clamp for longer sessions.",
    badge: "Metal Tripod",
    images: ["/products/metal-tripod-black.jpg"],
    highlights: [
      "All-metal construction",
      "Non-slip rubber feet",
      "Quick-release phone clamp",
      "Folds flat for storage",
    ],
    category: "Tripods",
    variants: [
      {
        id: "p3-v1",
        name: "Black",
        price: 5500,
        compareAt: 7000,
        image: "/products/metal-tripod-black.jpg",
      },
    ],
  },
  {
    id: "p4",
    slug: "tripod-remote",
    name: "Tripod Remote",
    tagline: "Bluetooth shutter | Pocket-size",
    description:
      "Pair once and capture hands-free. Compatible with most smartphones for photos, video start/stop, and group shots.",
    images: ["/products/remote-black.svg", "/products/remote-white.svg"],
    highlights: [
      "Bluetooth pairing",
      "Works up to 10 meters",
      "Rechargeable battery",
      "Fits keychain or pouch",
    ],
    category: "Accessories",
    variants: [
      {
        id: "p4-v1",
        name: "Black",
        price: 500,
        image: "/products/remote-black.svg",
      },
      {
        id: "p4-v2",
        name: "White",
        price: 500,
        image: "/products/remote-white.svg",
      },
    ],
  },
  {
    id: "p5",
    slug: "panel-light-pro",
    name: "Panel Light Pro",
    tagline: "Studio panel | Soft diffusion | AC + USB",
    description:
      "A larger panel light for interviews, product tables, and indoor streams. Soft diffusion and adjustable brightness without harsh hotspots.",
    images: ["/products/panel-light-black.jpg"],
    highlights: [
      "Soft diffusion panel",
      "Brightness dial",
      "AC or USB power",
      "Cold-shoe & stand mounts",
    ],
    category: "Lights",
    variants: [
      {
        id: "p5-v1",
        name: "Black",
        price: 13000,
        compareAt: 15000,
        image: "/products/panel-light-black.jpg",
      },
    ],
  },
  {
    id: "p6",
    slug: "magstand",
    name: "MagStand",
    tagline: "Magnetic desk stand | Snap-on mount",
    description:
      "A compact magnetic stand for desks and tables. Snap your phone on for calls, content, or watching—stable without bulky clamps.",
    badge: "Limited Time Only",
    images: ["/products/magstand-black.jpg", "/products/magstand-white.svg"],
    highlights: [
      "Strong magnetic hold",
      "Adjustable viewing angle",
      "Cable-friendly base",
      "Works with MagSafe cases",
    ],
    category: "Stands",
    variants: [
      {
        id: "p6-v1",
        name: "Black",
        price: 1500,
        compareAt: 3000,
        image: "/products/magstand-black.jpg",
      },
      {
        id: "p6-v2",
        name: "White",
        price: 1500,
        compareAt: 3000,
        image: "/products/magstand-white.svg",
      },
    ],
  },
  {
    id: "p7",
    slug: "360-mobile-holder",
    name: "360° Mobile Holder",
    tagline: "Ball head | Fits most tripods",
    description:
      "Upgrade any standard tripod with a 360° ball-head phone holder. Smooth pans and locks for portrait or landscape.",
    images: ["/products/holder-black.jpg", "/products/holder-white.svg"],
    highlights: [
      "Full 360° ball head",
      "Standard 1/4\" screw",
      "Secure spring clamp",
      "Portrait & landscape",
    ],
    category: "Accessories",
    variants: [
      {
        id: "p7-v1",
        name: "Black",
        price: 500,
        image: "/products/holder-black.jpg",
      },
      {
        id: "p7-v2",
        name: "White",
        price: 500,
        image: "/products/holder-white.svg",
      },
    ],
  },
  {
    id: "p8",
    slug: "suction-phone-holder",
    name: "Double Sided Suction Holder",
    tagline: "Stick to glass or wall | Hands-free",
    description:
      "Double-sided suction mounts your phone to smooth surfaces—mirrors, windows, tiles—for makeup tutorials, workouts, and hands-free video.",
    images: [
      "/products/suction-black.svg",
      "/products/suction-white.svg",
      "/products/suction-pink.svg",
    ],
    highlights: [
      "Strong dual suction cups",
      "Rotates for any angle",
      "No tools required",
      "Fits most phones",
    ],
    category: "Accessories",
    variants: [
      {
        id: "p8-v1",
        name: "Black",
        price: 650,
        image: "/products/suction-black.svg",
      },
      {
        id: "p8-v2",
        name: "White",
        price: 650,
        image: "/products/suction-white.svg",
      },
      {
        id: "p8-v3",
        name: "Pink",
        price: 650,
        image: "/products/suction-pink.svg",
      },
      {
        id: "p8-v4",
        name: "Purple",
        price: 650,
        image: "/products/suction-purple.svg",
      },
      {
        id: "p8-v5",
        name: "Blue",
        price: 650,
        image: "/products/suction-blue.svg",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const category = getProductBySlug(slug)?.category;
  const others = products.filter((p) => p.slug !== slug);
  // Same category first, then the rest in catalog order.
  return [
    ...others.filter((p) => p.category === category),
    ...others.filter((p) => p.category !== category),
  ].slice(0, limit);
}

export const categories = [...new Set(products.map((p) => p.category))];

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q),
  );
}

export function getVariant(product: Product, variantId?: string) {
  return (
    product.variants.find((v) => v.id === variantId) ?? product.variants[0]
  );
}
