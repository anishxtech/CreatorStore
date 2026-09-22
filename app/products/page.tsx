import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { searchProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = searchProducts(q);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-sm text-ink-muted">
        <Link href="/" className="hover:text-accent">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Products</span>
      </nav>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl text-ink sm:text-4xl">Shop</h1>
          <p className="mt-2 text-ink-muted">
            {q
              ? `${results.length} result${results.length === 1 ? "" : "s"} for “${q}”`
              : "Browse all creator gear"}
          </p>
        </div>
        {q && (
          <Link
            href="/products"
            className="text-sm font-medium text-accent hover:underline"
          >
            Clear search
          </Link>
        )}
      </div>

      {results.length === 0 ? (
        <p className="mt-16 text-center text-ink-muted">
          No products matched your search.{" "}
          <Link href="/products" className="text-accent hover:underline">
            View all
          </Link>
        </p>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
