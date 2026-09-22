import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">Contact</h1>
      <p className="mt-3 text-ink-muted">
        Questions about an order or a product? Reach out anytime.
      </p>

      <ul className="mt-8 space-y-4 text-ink">
        <li>
          <span className="block text-sm text-ink-muted">Email</span>
          <a
            href="mailto:creatorstore@gmail.com"
            className="font-medium hover:text-accent"
          >
            creatorstore@gmail.com
          </a>
        </li>
        <li>
          <span className="block text-sm text-ink-muted">Phone / WhatsApp</span>
          <a href="tel:+9779800000000" className="font-medium hover:text-accent">
            +977 9800000000
          </a>
        </li>
        <li>
          <span className="block text-sm text-ink-muted">Address</span>
          <span className="font-medium">Kathmandu, Nepal</span>
        </li>
      </ul>

      <form className="mt-10 space-y-4 rounded-3xl border border-line bg-surface p-6">
        <p className="text-sm text-ink-muted">
          Message form is UI-only (not sent anywhere).
        </p>
        <input
          type="text"
          placeholder="Your name"
          className="w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-accent"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-accent"
        />
        <textarea
          rows={4}
          placeholder="How can we help?"
          className="w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-accent"
        />
        <button
          type="button"
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-fg"
        >
          Send message
        </button>
      </form>
    </div>
  );
}
