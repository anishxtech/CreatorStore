import Link from "next/link";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/track", label: "Track Your Order" },
  { href: "/return-policy", label: "Return Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <Link href="/" className="font-display text-2xl tracking-tight">
            Online Store
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-surface/70">
            Your go-to destination for high-quality creator gear—tripods,
            mobile lights, and stands designed to elevate your content.
          </p>
          <div className="mt-4 flex gap-3 text-sm text-surface/80">
            <a
              href="https://wa.me/9779800000000"
              className="hover:text-accent-soft"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a href="mailto:hello@onlinestore.np" className="hover:text-accent-soft">
              Email
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-surface/50">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-surface/80 transition hover:text-accent-soft"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-surface/50">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-surface/80">
            <li>Kathmandu, Nepal</li>
            <li>
              <a href="mailto:hello@onlinestore.np" className="hover:text-accent-soft">
                hello@onlinestore.np
              </a>
            </li>
            <li>
              <a href="tel:+9779800000000" className="hover:text-accent-soft">
                +977 9800000000
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-surface/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-center text-xs text-surface/50 sm:px-6 sm:text-left">
          © {new Date().getFullYear()} Online Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
