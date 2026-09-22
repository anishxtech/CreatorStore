import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

export function FeaturedSection({ products }: { products: Product[] }) {
  return (
    <section id="featured" className="scroll-mt-20 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            Featured Products
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Creator Essentials
          </h2>
          <p className="mt-3 text-ink-muted">
            Premium tools designed to elevate your content creation game.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((product, i) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className={`group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl ${
                i === 0 ? "bg-[#1a2e28]" : "bg-[#1c1a2a]"
              }`}
            >
              <Image
                src={product.images[0]}
                alt=""
                fill
                className="object-cover opacity-50 transition duration-500 group-hover:scale-105 group-hover:opacity-60"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="relative z-10 flex flex-col justify-end p-6 sm:p-8">
                {product.badge && (
                  <span className="mb-2 text-xs font-medium uppercase tracking-wide text-accent-soft">
                    {product.badge}
                  </span>
                )}
                <h3 className="font-display text-2xl text-surface sm:text-3xl">
                  {product.featuredTitle ?? product.name}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-surface/70">
                  {product.featuredBlurb ?? product.tagline}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-soft">
                  Shop Now
                  <span
                    aria-hidden
                    className="transition group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
