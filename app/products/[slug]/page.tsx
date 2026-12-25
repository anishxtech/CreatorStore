import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/product-detail";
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
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:py-14">
      <nav className="mb-6 text-sm sm:mb-8 text-ink-muted">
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

      <ProductDetail key={product.id} product={product}>

      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-display text-2xl tracking-[-0.02em] text-ink">
          About this product
        </h2>
        <p className="mt-4 max-w-[65ch] leading-relaxed text-ink-muted">
          {product.description}
        </p>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <p className="section-kicker">More to explore</p>
          <h2 className="mt-2 font-display text-2xl tracking-[-0.02em] text-ink">
            You may also like
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-6 lg:grid-cols-4">
            {related.map((item) => {
              const v = item.variants[0];
              return (
                <article key={item.id} className="group">
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative block aspect-square overflow-hidden rounded-2xl bg-mist ring-1 ring-line/60"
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
      </ProductDetail>
    </div>
  );
}
