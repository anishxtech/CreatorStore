import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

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
            href={`mailto:${site.email}`}
            className="font-medium hover:text-accent"
          >
            {site.email}
          </a>
        </li>
        <li>
          <span className="block text-sm text-ink-muted">Phone / WhatsApp</span>
          <a href={`tel:+${site.whatsapp}`} className="font-medium hover:text-accent">
            {site.phoneDisplay}
          </a>
        </li>
        <li>
          <span className="block text-sm text-ink-muted">Address</span>
          <span className="font-medium">{site.address}</span>
        </li>
      </ul>

      <ContactForm />
    </div>
  );
}
