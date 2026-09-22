import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return Policy",
};

export default function ReturnPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">
        Return Policy
      </h1>
      <div className="mt-6 space-y-4 text-ink-muted leading-relaxed">
        <p>
          You may request a return within 7 days of delivery if the item is
          unused, in original packaging, and free of damage.
        </p>
        <p>
          Defective or wrong items are eligible for replacement or refund after
          we verify the issue. Shipping fees for returns of non-defective items
          may apply.
        </p>
        <p>
          Contact us with your order ID and photos of the product to start a
          return. This page is sample policy text for the demo store.
        </p>
      </div>
    </div>
  );
}
