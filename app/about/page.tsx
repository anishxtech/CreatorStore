import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">About Us</h1>
      <div className="mt-6 space-y-4 text-ink-muted leading-relaxed">
        <p>
          Creator Store is a Nepal-based shop for creator gear—tripods, lights,
          stands, and accessories that help you shoot cleaner content without
          the fuss.
        </p>
        <p>
          We started with a simple idea: good tools should be easy to buy,
          clearly priced in NPR, and delivered fast across Kathmandu and beyond.
        </p>
        <p>
          This site is a frontend demo with mock products and a local cart—ready
          for you to grow into a full store later.
        </p>
      </div>
      <Link
        href="/products"
        className="mt-8 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg hover:bg-accent-hover"
      >
        Shop products
      </Link>
    </div>
  );
}
