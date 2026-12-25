import Link from "next/link";
import { site, whatsappUrl } from "@/lib/site";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/return-policy", label: "Return Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line/40 bg-hero-deep text-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-3">
        <div>
          <Link
            href="/"
            className="font-display text-2xl tracking-[-0.03em] text-accent-soft"
          >
            Creator Store
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-surface/70">
            High-quality creator gear for Nepal—tripods, lights, and stands
            that help you ship cleaner content.
          </p>
          <div className="mt-5 flex gap-4 text-sm text-surface/70">
            <a
              href={whatsappUrl()}
              className="transition hover:text-accent-soft"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${site.email}`}
              className="transition hover:text-accent-soft"
            >
              Email
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-surface/60">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-surface/75 transition hover:text-accent-soft"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-surface/60">
            Contact
          </h3>
          <ul className="mt-5 space-y-2.5 text-sm text-surface/75">
            <li>{site.address}</li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition hover:text-accent-soft"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:+${site.whatsapp}`}
                className="transition hover:text-accent-soft"
              >
                {site.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-surface/8">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-surface/60 sm:px-6 sm:text-left">
          © {new Date().getFullYear()} Creator Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
