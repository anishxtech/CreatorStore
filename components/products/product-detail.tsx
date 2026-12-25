"use client";

import { useState, type ReactNode } from "react";
import { useCart } from "@/components/cart/cart-context";
import { formatRs } from "@/lib/format";
import type { Product } from "@/lib/types";
import { galleryImages } from "@/lib/variants";
import { ProductGallery } from "./product-gallery";
import { ProductPurchase } from "./product-purchase";

/** Keeps the photo, color, and quantity in step across the page. */
export function ProductDetail({
  product,
  children,
}: {
  product: Product;
  children?: ReactNode;
}) {
  const { addItem } = useCart();
  const images = galleryImages(product);
  const [variant, setVariant] = useState(product.variants[0]);
  const [image, setImage] = useState(variant.image);
  const [quantity, setQuantity] = useState(1);

  function addToCart() {
    addItem(
      {
        productId: product.id,
        productSlug: product.slug,
        productName: product.name,
        variantId: variant.id,
        variantName: variant.name,
        price: variant.price,
        compareAt: variant.compareAt,
        image: variant.image,
      },
      quantity,
    );
    setQuantity(1);
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start lg:gap-16">
        <ProductGallery
          productName={product.name}
          images={images}
          current={image}
          onSelect={setImage}
          variant={variant}
        />
        <ProductPurchase
          product={product}
          variant={variant}
          onSelect={(next) => {
            setVariant(next);
            setImage(next.image);
          }}
          quantity={quantity}
          onQuantity={setQuantity}
          onAdd={addToCart}
        />
      </div>

      {children}

      {/* Phones: the buy button stays in reach until the footer. */}
      <div className="sticky bottom-0 z-20 -mx-4 mt-10 flex items-center gap-4 border-t border-line bg-surface px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        <div className="min-w-0 flex-1">
          <p className="font-semibold tabular-nums text-ink">
            {formatRs(variant.price * quantity)}
          </p>
          <p className="truncate text-xs text-ink-muted">
            {quantity} × {variant.name}
          </p>
        </div>
        <button type="button" onClick={addToCart} className="btn-primary">
          Add to cart
        </button>
      </div>
    </>
  );
}
