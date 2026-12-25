"use client";

import Image from "next/image";
import { discountPercent } from "@/lib/format";
import { site } from "@/lib/site";
import type { ProductVariant } from "@/lib/types";

export function ProductGallery({
  productName,
  images,
  current,
  onSelect,
  variant,
}: {
  productName: string;
  images: string[];
  current: string;
  onSelect: (image: string) => void;
  variant: ProductVariant;
}) {
  const index = images.indexOf(current);
  const sale = discountPercent(variant.price, variant.compareAt);

  function prev() {
    onSelect(images[(index - 1 + images.length) % images.length]);
  }

  function next() {
    onSelect(images[(index + 1) % images.length]);
  }

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-mist ring-1 ring-line/60">
        <Image
          src={current}
          alt={`${productName} - Image ${index + 1}`}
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
        <div className="mt-2 flex gap-2 overflow-x-auto p-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => onSelect(src)}
              className={`relative h-[4.25rem] w-[4.25rem] shrink-0 overflow-hidden rounded-xl ring-2 transition ${
                i === index ? "ring-accent" : "ring-transparent hover:ring-line"
              }`}
            >
              <Image
                src={src}
                alt={`Show image ${i + 1}`}
                fill
                className="object-cover"
                sizes="68px"
              />
            </button>
          ))}
        </div>
      )}

      {site.exampleImages && (
        <p className="mt-3 text-xs text-ink-muted">
          Example image. Your item may look different; ask us on WhatsApp for
          photos of it.
        </p>
      )}
    </div>
  );
}
