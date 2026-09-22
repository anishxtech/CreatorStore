import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductPurchase } from "@/components/products/product-purchase";
import { formatRs } from "@/lib/format";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.tagline,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-8 text-sm text-ink-muted">
        <Link href="/" className="transition hover:text-accent">
          Home
        </Link>
        <span className="mx-2 text-line">/</span>
        <Link href="/products" className="transition hover:text-accent">
          Products
        </Link>
        <span className="mx-2 text-line">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-start">
        <ProductGallery product={product} />
        <ProductPurchase product={product} />
      </div>

      <section className="mt-16 rounded-2xl border border-line/70 bg-surface/80 p-6 sm:p-8">
        <p className="section-kicker">Details</p>
        <h2 className="mt-2 font-display text-2xl tracking-[-0.02em] text-ink">
          Description
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 text-[15px] leading-relaxed text-ink-muted">
          <p>{product.description}</p>
          <h3 className="font-display text-lg text-ink">What makes it special</h3>
          <ul className="space-y-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <p className="section-kicker">More to explore</p>
          <h2 className="mt-2 font-display text-2xl tracking-[-0.02em] text-ink">
            You may also like
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => {
              const v = item.variants[0];
              return (
                <article key={item.id} className="group">
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-mist ring-1 ring-line/60"
                  >
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </Link>
                  <h3 className="mt-3 font-display text-[15px] text-ink">
                    <Link
                      href={`/products/${item.slug}`}
                      className="transition hover:text-accent"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm tabular-nums text-ink-muted">
                    {formatRs(v.price)}
                    {v.compareAt && v.compareAt > v.price && (
                      <span className="ml-2 line-through">
                        {formatRs(v.compareAt)}
                      </span>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
