import { FeaturedSection } from "@/components/home/featured-section";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ProductCard } from "@/components/products/product-card";
import { getFeaturedProducts, products } from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Hero />
      <FeaturedSection products={featured} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="section-kicker">Shop all</p>
            <h2 className="mt-3 font-display text-3xl tracking-[-0.02em] text-ink sm:text-4xl">
              Ready to ship
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
              Choose a color, add to cart, and order on WhatsApp. Pay cash on
              delivery.
            </p>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-12 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <HowItWorks />
    </>
  );
}
