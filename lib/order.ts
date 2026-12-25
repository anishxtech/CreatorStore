import { formatRs } from "./format";
import type { Order } from "./types";

/** Returns the 10-digit Nepali mobile number, or null if it isn't one. */
export function normalizePhone(input: string): string | null {
  const compact = input.replace(/[\s()-]/g, "");
  return compact.match(/^(?:\+?977)?(9[78]\d{8})$/)?.[1] ?? null;
}

export function createOrderId(): string {
  return `CS-${Date.now().toString(36).toUpperCase()}`;
}

export function buildOrderMessage(order: Order): string {
  const { customer } = order;
  const lines = [
    `*New order ${order.id}*`,
    "",
    ...order.items.map(
      (item) =>
        `${item.quantity} × ${item.productName} (${item.variantName}): ${formatRs(item.price * item.quantity)}`,
    ),
    "",
    `Subtotal: ${formatRs(order.subtotal)}`,
    `Shipping: ${formatRs(order.shipping)}`,
    `*Total: ${formatRs(order.total)}* (Cash on Delivery)`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    `City: ${customer.city}`,
  ];
  if (customer.notes) lines.push(`Notes: ${customer.notes}`);
  return lines.join("\n");
}
