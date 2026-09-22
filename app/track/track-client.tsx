"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/components/cart/cart-context";
import { formatRs } from "@/lib/format";
import type { PlacedOrder } from "@/lib/types";

const statusLabel: Record<PlacedOrder["status"], string> = {
  placed: "Order placed",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
};

export default function TrackClient() {
  const searchParams = useSearchParams();
  const { getOrder } = useCart();
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<PlacedOrder | null | undefined>(undefined);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setQuery(id);
      setOrder(getOrder(id) ?? null);
      setSearched(true);
    }
  }, [searchParams, getOrder]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = getOrder(query);
    setOrder(found ?? null);
    setSearched(true);
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">
        Track your order
      </h1>
      <p className="mt-2 text-ink-muted">
        Enter the order ID from checkout. Demo orders live only in this
        browser.
      </p>

      <form onSubmit={onSubmit} className="mt-8 flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. OS-XXXX"
          className="flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg hover:bg-accent-hover"
        >
          Track
        </button>
      </form>

      {searched && order === null && (
        <p className="mt-8 rounded-2xl border border-line bg-mist px-4 py-6 text-center text-ink-muted">
          No order found for that ID. Place an order from{" "}
          <Link href="/checkout" className="text-accent hover:underline">
            checkout
          </Link>{" "}
          first.
        </p>
      )}

      {order && (
        <div className="mt-8 rounded-3xl border border-line bg-surface p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-sm font-semibold text-ink">
                {order.id}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                {new Date(order.createdAt).toLocaleString("en-NP")}
              </p>
            </div>
            <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-accent">
              {statusLabel[order.status]}
            </span>
          </div>

          <ol className="mt-6 space-y-3 border-l-2 border-accent/30 pl-4">
            {(["placed", "confirmed", "shipped", "delivered"] as const).map(
              (step, i) => {
                const active =
                  ["placed", "confirmed", "shipped", "delivered"].indexOf(
                    order.status,
                  ) >= i;
                return (
                  <li
                    key={step}
                    className={`text-sm ${active ? "font-medium text-ink" : "text-ink-muted"}`}
                  >
                    {statusLabel[step]}
                  </li>
                );
              },
            )}
          </ol>

          <ul className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
            {order.items.map((item) => (
              <li key={item.variantId} className="flex justify-between gap-2">
                <span className="text-ink-muted">
                  {item.productName} ({item.variantName}) × {item.quantity}
                </span>
                <span className="font-medium text-ink">
                  {formatRs(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between text-sm font-semibold text-ink">
            <span>Total</span>
            <span>{formatRs(order.total)}</span>
          </div>
          <p className="mt-4 text-sm text-ink-muted">
            Delivering to {order.customer.name}, {order.customer.address},{" "}
            {order.customer.city}
          </p>
        </div>
      )}
    </div>
  );
}
