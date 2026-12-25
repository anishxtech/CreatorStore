"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { useCart } from "@/components/cart/cart-context";
import { formatRs } from "@/lib/format";
import { buildOrderMessage, createOrderId, normalizePhone } from "@/lib/order";
import { site, whatsappUrl } from "@/lib/site";
import type { Customer, Order } from "@/lib/types";

export function CheckoutClient() {
  const { items, subtotal, clearCart } = useCart();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [sentId, setSentId] = useState("");
  const [error, setError] = useState("");

  const total = subtotal + site.shipping;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = new FormData(e.currentTarget);
    const text = (name: string) => String(form.get(name) || "").trim();
    const phone = normalizePhone(text("phone"));
    const details = {
      name: text("name"),
      address: text("address"),
      city: text("city"),
      notes: text("notes") || undefined,
    };

    if (!details.name || !details.address || !details.city) {
      setError("Please fill in your name, delivery address, and city.");
      return;
    }
    if (!phone) {
      setError(
        "Please enter a 10-digit Nepali mobile number starting with 97 or 98.",
      );
      return;
    }

    const next: Order = {
      id: createOrderId(),
      customer: { ...details, phone },
      items,
      subtotal,
      shipping: site.shipping,
      total,
    };
    setCustomer(next.customer);
    setOrder(next);
    window.scrollTo(0, 0);
    // If the browser blocks this, the next screen has a normal link.
    window.open(whatsappUrl(buildOrderMessage(next)), "_blank", "noopener");
  }

  function onSent(id: string) {
    setSentId(id);
    clearCart();
    window.scrollTo(0, 0);
  }

  if (sentId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <p className="section-kicker">Order {sentId}</p>
        <h1 className="mt-2 font-display text-3xl text-ink">Thank you!</h1>
        <p className="mt-3 text-ink-muted">
          We&apos;ll confirm your order and delivery in your WhatsApp chat. Pay
          cash when it arrives.
        </p>
        <Link href="/products" className="btn-primary mt-8">
          Keep shopping
        </Link>
      </div>
    );
  }

  if (order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <p className="section-kicker">One last step</p>
        <h1 className="mt-2 font-display text-3xl text-ink">
          Press send in WhatsApp
        </h1>
        <p className="mt-3 text-ink-muted">
          Your order is written in a WhatsApp message. It reaches us only after
          you send it.
        </p>
        <div className="mt-6 rounded-2xl bg-mist px-4 py-4">
          <p className="font-mono text-lg font-semibold text-ink">{order.id}</p>
          <p className="mt-1 text-sm text-ink-muted">
            Total: {formatRs(order.total)} · Cash on Delivery
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3">
          <a
            href={whatsappUrl(buildOrderMessage(order))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Open WhatsApp again
          </a>
          <button
            type="button"
            onClick={() => onSent(order.id)}
            className="btn-outline"
          >
            I&apos;ve sent it
          </button>
          <button
            type="button"
            onClick={() => setOrder(null)}
            className="py-2 text-sm font-medium text-accent hover:underline"
          >
            Change my details
          </button>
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
          className="btn-primary mt-6"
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
        Fill in your delivery details, then send the order to us on WhatsApp.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <form onSubmit={onSubmit} className="space-y-4 lg:col-span-3">
          <Field name="name" label="Full name" autoComplete="name" defaultValue={customer?.name} required />
          <Field name="phone" label="Mobile number" type="tel" autoComplete="tel" placeholder="98XXXXXXXX" defaultValue={customer?.phone} required />
          <Field name="address" label="Delivery address" autoComplete="street-address" defaultValue={customer?.address} required />
          <Field name="city" label="City" autoComplete="address-level2" defaultValue={customer?.city} required />
          <div>
            <label htmlFor="notes" className="text-sm font-medium text-ink">
              Order notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              maxLength={300}
              defaultValue={customer?.notes}
              className="mt-1.5 w-full rounded-xl border border-line bg-surface px-3 py-2 text-base outline-none sm:text-sm focus:border-accent"
            />
          </div>

          {error && <p role="alert" className="text-sm text-danger">{error}</p>}

          <button
            type="submit"
            className="btn-primary w-full"
          >
            Order on WhatsApp · {formatRs(total)}
          </button>
          <p className="text-center text-xs text-ink-muted">
            Pay cash on delivery
          </p>
        </form>

        <aside className="self-start rounded-2xl border border-line bg-surface p-5 lg:col-span-2">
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
              <span>{formatRs(site.shipping)}</span>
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
  ...input
}: {
  name: string;
  label: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
        {input.required && <span className="text-danger"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        maxLength={120}
        {...input}
        className="mt-1.5 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base outline-none sm:text-sm focus:border-accent"
      />
    </div>
  );
}
