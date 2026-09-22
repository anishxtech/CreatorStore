"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatRs, discountPercent } from "@/lib/format";
import type { Product, ProductVariant } from "@/lib/types";
import { pricesMatch, swatchColor } from "@/lib/variants";
import { useCart } from "@/components/cart/cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const samePrice = pricesMatch(product.variants);
  const [selectedId, setSelectedId] = useState(product.variants[0].id);

  const selected = useMemo(
    () =>
      product.variants.find((v) => v.id === selectedId) ?? product.variants[0],
    [product.variants, selectedId],
  );

  const sale = discountPercent(selected.price, selected.compareAt);

  function buy(variant: ProductVariant) {
    addItem({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      variantId: variant.id,
      variantName: variant.name,
      price: variant.price,
      compareAt: variant.compareAt,
      image: variant.image,
    });
  }

  return (
    <article className="group">
      <figure className="relative aspect-square overflow-hidden rounded-2xl bg-mist">
        <Link href={`/products/${product.slug}`}>
          <Image
            src={samePrice ? selected.image : product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </Link>
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-md bg-ink/85 px-2 py-1 text-xs font-medium text-surface">
            {product.badge}
          </span>
        )}
        {sale && (
          <span className="absolute right-3 top-3 rounded-md bg-accent px-2 py-1 text-xs font-semibold text-accent-fg">
            −{sale}%
          </span>
        )}
      </figure>

      <div className="mt-3">
        <h2 className="font-display text-lg text-ink">
          <Link
            href={`/products/${product.slug}`}
            className="hover:text-accent"
          >
            {product.name}
          </Link>
        </h2>

        {samePrice ? (
          <div className="mt-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-ink">
                {formatRs(selected.price)}
              </span>
              {selected.compareAt && selected.compareAt > selected.price && (
                <span className="text-ink-muted line-through">
                  {formatRs(selected.compareAt)}
                </span>
              )}
            </div>

            {product.variants.length > 1 && (
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {product.variants.map((variant) => {
                  const active = variant.id === selected.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      title={variant.name}
                      aria-label={variant.name}
                      aria-pressed={active}
                      onClick={() => setSelectedId(variant.id)}
                      className={`h-7 w-7 rounded-full border-2 transition ${
                        active
                          ? "border-accent ring-2 ring-accent/25"
                          : "border-line hover:border-ink-muted"
                      }`}
                      style={{ backgroundColor: swatchColor(variant.name) }}
                    />
                  );
                })}
                <span className="ml-1 text-xs text-ink-muted">
                  {selected.name}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => buy(selected)}
              className="mt-3 w-full rounded-full bg-accent py-2 text-sm font-semibold text-accent-fg transition hover:bg-accent-hover"
            >
              Buy
            </button>
          </div>
        ) : (
          <div className="mt-2 space-y-1.5">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => buy(variant)}
                className="flex w-full items-center gap-3 rounded-xl border border-line bg-surface px-2 py-1.5 text-left transition hover:border-accent/40 hover:bg-mist/60"
              >
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-mist">
                  <Image
                    src={variant.image}
                    alt={variant.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-ink">
                    {variant.name}
                  </span>
                  <span className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-ink">
                      {formatRs(variant.price)}
                    </span>
                    {variant.compareAt &&
                      variant.compareAt > variant.price && (
                        <span className="text-ink-muted line-through">
                          {formatRs(variant.compareAt)}
                        </span>
                      )}
                  </span>
                </span>
                <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-fg">
                  Buy
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
