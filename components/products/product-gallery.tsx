"use client";

import Image from "next/image";
import { useState } from "react";
import { discountPercent, formatRs } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const images = product.images.length ? product.images : [product.variants[0].image];
  const current = images[index] ?? images[0];
  const first = product.variants[0];
  const sale = discountPercent(first.price, first.compareAt);

  function prev() {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  }

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-mist">
        <Image
          src={current}
          alt={`${product.name} - Image ${index + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-surface/90 px-3 py-2 text-ink shadow"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-surface/90 px-3 py-2 text-ink shadow"
              aria-label="Next image"
            >
              ›
            </button>
          </>
        )}
        {sale && (
          <span className="absolute left-4 top-4 rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-accent-fg">
            −{sale}% OFF
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setIndex(i)}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 ${
                i === index ? "border-accent" : "border-transparent"
              }`}
            >
              <Image src={src} alt={`Thumbnail ${i + 1}`} fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      )}

      {first.compareAt && first.compareAt > first.price && (
        <p className="mt-2 text-sm text-ink-muted">
          From {formatRs(first.price)}{" "}
          <span className="line-through">{formatRs(first.compareAt)}</span>
        </p>
      )}
    </div>
  );
}
