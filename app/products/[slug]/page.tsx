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
      <nav className="mb-6 text-sm text-ink-muted">
        <Link href="/" className="hover:text-accent">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-accent">
          Products
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ProductGallery product={product} />
        <ProductPurchase product={product} />
      </div>

      <section className="mt-16 border-t border-line pt-10">
        <h2 className="font-display text-2xl text-ink">Description</h2>
        <div className="mt-4 max-w-3xl space-y-4 text-ink-muted leading-relaxed">
          <p>{product.description}</p>
          <h3 className="font-display text-lg text-ink">
            What Makes It Special
          </h3>
          <ul className="list-disc space-y-2 pl-5">
            {product.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl text-ink">You May Also Like</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => {
              const v = item.variants[0];
              return (
                <article key={item.id}>
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative block aspect-square overflow-hidden rounded-2xl bg-mist"
                  >
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      className="object-cover transition hover:scale-[1.03]"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </Link>
                  <h3 className="mt-3 font-medium text-ink">
                    <Link
                      href={`/products/${item.slug}`}
                      className="hover:text-accent"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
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
