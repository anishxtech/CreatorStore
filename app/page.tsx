import { FeaturedSection } from "@/components/home/featured-section";
import { Hero } from "@/components/home/hero";
import { ProductCard } from "@/components/products/product-card";
import { getFeaturedProducts, products } from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Hero />
      <FeaturedSection products={featured} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            Shop All
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Creator gear, ready to ship
          </h2>
          <p className="mt-3 text-ink-muted">
            Pick a variant and buy—or open a product for full details.
          </p>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
