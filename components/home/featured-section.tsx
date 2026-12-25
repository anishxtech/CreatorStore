import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

export function FeaturedSection({ products }: { products: Product[] }) {
  return (
    <section id="featured" className="relative z-10 -mt-10 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[1.75rem] border border-line/70 bg-surface/95 px-5 py-12 shadow-[0_24px_80px_-40px_rgba(10,20,17,0.35)] backdrop-blur-sm sm:px-10 sm:py-14">
          <div className="max-w-xl">
            <p className="section-kicker">Featured</p>
            <h2 className="mt-3 font-display text-3xl tracking-[-0.02em] text-ink sm:text-4xl">
              Creator essentials
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
              The two pieces most creators start with—stable framing and clean
              light.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {products.map((product, i) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className={`group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl ${
                  i === 0 ? "bg-hero-mid" : "bg-[#121820]"
                }`}
              >
                <Image
                  src={product.featuredImage ?? product.images[0]}
                  alt=""
                  fill
                  className="object-cover opacity-80 transition duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-95"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
                <div className="relative z-10 flex flex-col justify-end p-6 sm:p-8">
                  {product.badge && (
                    <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
                      {product.badge}
                    </span>
                  )}
                  <h3 className="font-display text-2xl tracking-[-0.02em] text-white sm:text-[1.75rem]">
                    {product.featuredTitle ?? product.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/85">
                    {product.featuredBlurb ?? product.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Shop now
                    <span
                      aria-hidden
                      className="transition duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
