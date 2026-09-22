"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/cart/cart-context";
import { formatRs } from "@/lib/format";
import type { PlacedOrder } from "@/lib/types";

const SHIPPING = 100;

export default function CheckoutPage() {
  const { items, subtotal, placeOrder } = useCart();
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [error, setError] = useState("");

  const total = subtotal + (items.length ? SHIPPING : 0);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const email = String(form.get("email") || "").trim();
    const address = String(form.get("address") || "").trim();
    const city = String(form.get("city") || "").trim();
    const notes = String(form.get("notes") || "").trim();

    if (!name || !phone || !address || !city) {
      setError("Please fill in name, phone, address, and city.");
      return;
    }

    const order = placeOrder({
      customer: { name, phone, email, address, city, notes: notes || undefined },
      items: [...items],
      subtotal,
      shipping: SHIPPING,
      total,
    });
    setPlaced(order);
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <p className="text-sm font-medium uppercase tracking-wider text-accent">
          Order placed
        </p>
        <h1 className="mt-2 font-display text-3xl text-ink">Thank you!</h1>
        <p className="mt-3 text-ink-muted">
          Your mock order is saved in this browser. Use the order ID below on
          the Track page.
        </p>
        <p className="mt-6 rounded-2xl bg-mist px-4 py-4 font-mono text-lg font-semibold text-ink">
          {placed.id}
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          Total: {formatRs(placed.total)} · Cash on Delivery
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={`/track?id=${encodeURIComponent(placed.id)}`}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg hover:bg-accent-hover"
          >
            Track order
          </Link>
          <Link
            href="/products"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink hover:bg-mist"
          >
            Keep shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-3xl text-ink">Checkout</h1>
        <p className="mt-3 text-ink-muted">Your cart is empty.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">Checkout</h1>
      <p className="mt-2 text-ink-muted">
        Frontend demo—no real payment. Orders are stored in localStorage.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <form onSubmit={onSubmit} className="space-y-4 lg:col-span-3">
          <Field name="name" label="Full name" required />
          <Field name="phone" label="Phone" type="tel" required />
          <Field name="email" label="Email" type="email" />
          <Field name="address" label="Delivery address" required />
          <Field name="city" label="City" required />
          <div>
            <label htmlFor="notes" className="text-sm font-medium text-ink">
              Order notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              className="mt-1.5 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>

          {error && <p className="text-sm text-danger">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-accent py-3.5 text-sm font-semibold text-accent-fg transition hover:bg-accent-hover"
          >
            Place order · {formatRs(total)}
          </button>
          <p className="text-center text-xs text-ink-muted">
            Cash on Delivery available
          </p>
        </form>

        <aside className="rounded-3xl border border-line bg-surface p-5 lg:col-span-2">
          <h2 className="font-display text-xl text-ink">Order summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item.variantId} className="flex gap-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-mist">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </span>
                <span className="min-w-0 flex-1 text-sm">
                  <span className="block truncate font-medium text-ink">
                    {item.productName}
                  </span>
                  <span className="text-ink-muted">
                    {item.variantName} × {item.quantity}
                  </span>
                </span>
                <span className="text-sm font-medium text-ink">
                  {formatRs(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
            <div className="flex justify-between text-ink-muted">
              <span>Subtotal</span>
              <span>{formatRs(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-muted">
              <span>Shipping</span>
              <span>{formatRs(SHIPPING)}</span>
            </div>
            <div className="flex justify-between pt-2 text-base font-semibold text-ink">
              <span>Total</span>
              <span>{formatRs(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-accent"
      />
    </div>
  );
}
