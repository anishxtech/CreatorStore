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
    <article className="group flex flex-col">
      <figure className="relative aspect-square overflow-hidden rounded-2xl bg-mist ring-1 ring-line/60">
        <Link href={`/products/${product.slug}`} className="absolute inset-0">
          <Image
            src={samePrice ? selected.image : product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 1024px) 50vw, 33vw"
          />
        </Link>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition group-hover:opacity-100" />
        {product.badge && (
          <span className="absolute left-3 top-3 hidden rounded-md sm:block bg-ink/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-surface backdrop-blur-sm">
            {product.badge}
          </span>
        )}
        {sale && (
          <span className="absolute right-2 top-2 sm:right-3 sm:top-3 rounded-md bg-brass-soft px-2.5 py-1 text-[11px] font-semibold text-brass">
            −{sale}%
          </span>
        )}
      </figure>

      <div className="mt-4 flex flex-1 flex-col">
        <h2 className="font-display text-base leading-snug tracking-[-0.01em] sm:text-lg text-ink">
          <Link
            href={`/products/${product.slug}`}
            className="transition hover:text-accent"
          >
            {product.name}
          </Link>
        </h2>

        {samePrice ? (
          <>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
              <span className="text-[15px] font-semibold tabular-nums text-ink">
                {formatRs(selected.price)}
              </span>
              {selected.compareAt && selected.compareAt > selected.price && (
                <span className="text-sm tabular-nums text-ink-muted line-through">
                  {formatRs(selected.compareAt)}
                </span>
              )}
            </div>

            {/* Always show color row so cards align in the grid */}
            <div className="mt-3 flex min-h-7 flex-wrap items-center gap-1.5">
              {product.variants.map((variant) => {
                const active = variant.id === selected.id;
                const color = swatchColor(variant.name);
                const isLight = /white|silver/i.test(variant.name);
                return (
                  <button
                    key={variant.id}
                    type="button"
                    title={variant.name}
                    aria-label={variant.name}
                    aria-pressed={active}
                    onClick={() => setSelectedId(variant.id)}
                    className={`h-7 w-7 rounded-full transition ${
                      active
                        ? "ring-2 ring-accent ring-offset-2 ring-offset-background"
                        : "ring-1 ring-line hover:ring-ink-muted"
                    } ${isLight ? "border border-line" : ""}`}
                    style={{ backgroundColor: color }}
                  />
                );
              })}
              <span className="ml-0.5 text-xs text-ink-muted">
                {selected.name}
              </span>
            </div>

            <div className="mt-auto pt-4">
              <button
                type="button"
                onClick={() => buy(selected)}
                className="btn-primary w-full px-3"
              >
                Add to cart
              </button>
            </div>
          </>
        ) : (
          <div className="mt-3 space-y-2">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => buy(variant)}
                className="flex w-full items-center gap-3 rounded-xl border border-line bg-surface px-2.5 py-2 text-left transition hover:border-accent/35 hover:bg-mist/50"
              >
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-mist">
                  <Image
                    src={variant.image}
                    alt={variant.name}
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-ink">
                    {variant.name}
                  </span>
                  <span className="flex items-center gap-2 text-sm">
                    <span className="font-semibold tabular-nums text-ink">
                      {formatRs(variant.price)}
                    </span>
                    {variant.compareAt &&
                      variant.compareAt > variant.price && (
                        <span className="tabular-nums text-ink-muted line-through">
                          {formatRs(variant.compareAt)}
                        </span>
                      )}
                  </span>
                </span>
                <span className="shrink-0 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-fg">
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
