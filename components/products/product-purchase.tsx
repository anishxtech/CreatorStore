"use client";

import Image from "next/image";
import { discountPercent, formatRs } from "@/lib/format";
import { site, whatsappUrl } from "@/lib/site";
import type { Product, ProductVariant } from "@/lib/types";
import { pricesMatch, swatchColor } from "@/lib/variants";

export function ProductPurchase({
  product,
  variant,
  onSelect,
  quantity,
  onQuantity,
  onAdd,
}: {
  product: Product;
  variant: ProductVariant;
  onSelect: (variant: ProductVariant) => void;
  quantity: number;
  onQuantity: (quantity: number) => void;
  onAdd: () => void;
}) {
  const samePrice = pricesMatch(product.variants);

  const sale = discountPercent(variant.price, variant.compareAt);

  return (
    <div>
      {product.badge && (
        <p className="section-kicker">{product.badge}</p>
      )}
      <h1 className="mt-2 font-display text-3xl tracking-[-0.02em] text-ink sm:text-[2.5rem] sm:leading-tight">
        {product.name}
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
        {product.tagline}
      </p>

      <div className="mt-6 flex flex-wrap items-baseline gap-3">
        <span className="font-display text-3xl tabular-nums tracking-[-0.02em] text-ink">
          {formatRs(variant.price)}
        </span>
        {variant.compareAt && variant.compareAt > variant.price && (
          <>
            <span className="text-lg tabular-nums text-ink-muted line-through">
              {formatRs(variant.compareAt)}
            </span>
            {sale && (
              <span className="rounded-md bg-brass-soft px-2 py-0.5 text-sm font-semibold text-brass">
                Save {sale}%
              </span>
            )}
          </>
        )}
      </div>
      <p className="mt-2 text-sm font-medium text-accent">In stock · Ships from Kathmandu</p>

      {product.variants.length > 1 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-ink">
            {samePrice ? "Color" : "Select variant"}
          </h3>
          {samePrice ? (
            <div className="mt-3.5 flex flex-wrap items-center gap-3">
              {product.variants.map((v) => {
                const active = v.id === variant.id;
                const isLight = /white|silver/i.test(v.name);
                return (
                  <button
                    key={v.id}
                    type="button"
                    title={v.name}
                    aria-label={v.name}
                    aria-pressed={active}
                    onClick={() => onSelect(v)}
                    className={`h-9 w-9 rounded-full transition ${
                      active
                        ? "ring-2 ring-accent ring-offset-2 ring-offset-background"
                        : "ring-1 ring-line hover:ring-ink-muted"
                    } ${isLight ? "border border-line" : ""}`}
                    style={{ backgroundColor: swatchColor(v.name) }}
                  />
                );
              })}
              <span className="text-sm text-ink-muted">{variant.name}</span>
            </div>
          ) : (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onSelect(v)}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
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
                    <span className="text-sm tabular-nums text-ink-muted">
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
        <h3 className="text-sm font-semibold text-ink">Key highlights</h3>
        <ul className="mt-3 space-y-2.5">
          {product.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div
          role="group"
          aria-label="Quantity"
          className="flex h-11 items-center rounded-xl border border-line bg-surface"
        >
          <button
            type="button"
            onClick={() => onQuantity(quantity - 1)}
            disabled={quantity <= 1}
            className="h-full w-11 text-lg text-ink disabled:text-ink-muted/50"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span aria-live="polite" className="w-8 text-center tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => onQuantity(quantity + 1)}
            className="h-full w-11 text-lg text-ink"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        {/* Phones use the buy bar at the bottom of the screen instead. */}
        <div className="hidden flex-1 sm:block sm:max-w-[260px]">
          <button
            type="button"
            onClick={onAdd}
            className="btn-primary h-11 w-full"
          >
            Add to cart
          </button>
        </div>
      </div>

      <a
        href={whatsappUrl(
          `Hi, I have a question about the ${product.name} (${variant.name}).`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block py-1 text-sm font-medium text-accent hover:underline"
      >
        Ask about this product on WhatsApp
      </a>

      <dl className="mt-6 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-surface py-4 text-center">
        {[
          ["Delivery", formatRs(site.shipping)],
          ["Payment", "Cash on delivery"],
          ["Returns", "Within 7 days"],
        ].map(([label, value]) => (
          <div key={label} className="px-2">
            <dt className="text-xs text-ink-muted">{label}</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
