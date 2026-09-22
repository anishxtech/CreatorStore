"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import { discountPercent, formatRs } from "@/lib/format";
import type { Product } from "@/lib/types";
import { pricesMatch, swatchColor } from "@/lib/variants";

export function ProductPurchase({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const samePrice = pricesMatch(product.variants);

  const variant = useMemo(
    () => product.variants.find((v) => v.id === variantId) ?? product.variants[0],
    [product.variants, variantId],
  );

  const sale = discountPercent(variant.price, variant.compareAt);

  return (
    <div>
      {product.badge && (
        <p className="text-sm font-medium uppercase tracking-wider text-accent">
          {product.badge}
        </p>
      )}
      <h1 className="mt-1 font-display text-3xl text-ink sm:text-4xl">
        {product.name}
      </h1>
      <p className="mt-2 text-ink-muted">{product.tagline}</p>

      <div className="mt-5 flex flex-wrap items-end gap-3">
        <span className="font-display text-3xl text-ink">
          {formatRs(variant.price)}
        </span>
        {variant.compareAt && variant.compareAt > variant.price && (
          <>
            <span className="text-lg text-ink-muted line-through">
              {formatRs(variant.compareAt)}
            </span>
            {sale && (
              <span className="rounded-md bg-mist px-2 py-0.5 text-sm font-medium text-accent">
                Save {sale}%
              </span>
            )}
          </>
        )}
      </div>
      <p className="mt-1 text-sm font-medium text-accent">In Stock</p>

      {product.variants.length > 1 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-ink">
            {samePrice ? "Color" : "Select Variant"}
          </h3>
          {samePrice ? (
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {product.variants.map((v) => {
                const active = v.id === variant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    title={v.name}
                    aria-label={v.name}
                    aria-pressed={active}
                    onClick={() => setVariantId(v.id)}
                    className={`h-9 w-9 rounded-full border-2 transition ${
                      active
                        ? "border-accent ring-2 ring-accent/25"
                        : "border-line hover:border-ink-muted"
                    }`}
                    style={{ backgroundColor: swatchColor(v.name) }}
                  />
                );
              })}
              <span className="ml-1 text-sm text-ink-muted">{variant.name}</span>
            </div>
          ) : (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariantId(v.id)}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2 text-left transition ${
                    v.id === variant.id
                      ? "border-accent bg-mist/80"
                      : "border-line bg-surface hover:border-accent/40"
                  }`}
                >
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-mist">
                    <Image
                      src={v.image}
                      alt={v.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink">
                      {v.name}
                    </span>
                    <span className="text-sm text-ink-muted">
                      {formatRs(v.price)}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-8">
        <h3 className="text-sm font-semibold text-ink">Key Highlights</h3>
        <ul className="mt-3 space-y-2">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-ink-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() =>
          addItem({
            productId: product.id,
            productSlug: product.slug,
            productName: product.name,
            variantId: variant.id,
            variantName: variant.name,
            price: variant.price,
            compareAt: variant.compareAt,
            image: variant.image,
          })
        }
        className="mt-8 w-full rounded-full bg-accent py-3.5 text-sm font-semibold text-accent-fg transition hover:bg-accent-hover sm:w-auto sm:px-10"
      >
        Add to Cart
      </button>

      <ul className="mt-8 flex flex-wrap gap-4 text-xs font-medium uppercase tracking-wide text-ink-muted">
        <li>Fast Delivery</li>
        <li>Secure Payment</li>
        <li>Easy Returns</li>
      </ul>
    </div>
  );
}
