import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { categories, searchProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
};

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

function shopHref(category?: string, q?: string): string {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (q) query.set("q", q);
  const text = query.toString();
  return text ? `/products?${text}` : "/products";
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = first(params.q).trim();
  const category = categories.find((c) => c === first(params.category));
  const results = searchProducts(q).filter(
    (p) => !category || p.category === category,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-8 text-sm text-ink-muted">
        <Link href="/" className="transition hover:text-accent">
          Home
        </Link>
        <span className="mx-2 text-line">/</span>
        <span className="text-ink">Products</span>
      </nav>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">Catalog</p>
          <h1 className="mt-2 font-display text-3xl tracking-[-0.02em] text-ink sm:text-4xl">
            Shop
          </h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            {q
              ? `${results.length} result${results.length === 1 ? "" : "s"} for “${q}”`
              : `${results.length} product${results.length === 1 ? "" : "s"}`}
          </p>
        </div>
        {q && (
          <Link
            href={shopHref(category)}
            className="text-sm font-medium text-accent transition hover:underline"
          >
            Clear search
          </Link>
        )}
      </div>

      <nav aria-label="Categories" className="mt-6 flex flex-wrap gap-2">
        {[undefined, ...categories].map((c) => {
          const active = c === category;
          return (
            <Link
              key={c ?? "all"}
              href={shopHref(c, q)}
              aria-current={active ? "page" : undefined}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                active
                  ? "border-ink bg-ink text-surface"
                  : "border-line bg-surface text-ink hover:border-ink-muted"
              }`}
            >
              {c ?? "All"}
            </Link>
          );
        })}
      </nav>

      {results.length === 0 ? (
        <p className="mt-16 text-center text-ink-muted">
          No products matched your search.{" "}
          <Link href="/products" className="text-accent hover:underline">
            View all
          </Link>
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
