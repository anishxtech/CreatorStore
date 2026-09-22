"use client";

import Image from "next/image";
import { useState } from "react";
import { discountPercent } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const images = product.images.length
    ? product.images
    : [product.variants[0].image];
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
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist ring-1 ring-line/60 sm:aspect-square">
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
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-surface/90 text-lg text-ink backdrop-blur-sm transition hover:bg-surface"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-surface/90 text-lg text-ink backdrop-blur-sm transition hover:bg-surface"
              aria-label="Next image"
            >
              ›
            </button>
          </>
        )}
        {sale && (
          <span className="absolute left-4 top-4 rounded-md bg-brass-soft px-2.5 py-1 text-xs font-semibold text-brass">
            −{sale}% off
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setIndex(i)}
              className={`relative h-[4.25rem] w-[4.25rem] shrink-0 overflow-hidden rounded-xl ring-2 transition ${
                i === index ? "ring-accent" : "ring-transparent hover:ring-line"
              }`}
            >
              <Image
                src={src}
                alt={`Thumbnail ${i + 1}`}
                fill
                className="object-cover"
                sizes="68px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
