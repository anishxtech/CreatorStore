import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-surface">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/products/hero.svg"
          alt=""
          fill
          priority
          className="object-cover object-right opacity-90"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/25" />
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-hero-glow/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[min(88vh,760px)] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6">
        <p className="animate-fade-up font-display text-3xl tracking-tight text-accent-soft sm:text-4xl md:text-5xl">
          Online Store
        </p>
        <h1 className="animate-fade-up-delay mt-4 max-w-xl font-display text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Elevate your content craft
        </h1>
        <p className="animate-fade-up-delay-2 mt-5 max-w-md text-base leading-relaxed text-surface/75 sm:text-lg">
          Professional-grade tripods, lights, and gear designed to make
          creation simple—so you can ship stunning content.
        </p>
        <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-fg transition hover:bg-accent-hover"
          >
            Shop
          </Link>
          <Link
            href="#featured"
            className="rounded-full border border-surface/30 px-7 py-3 text-sm font-semibold text-surface transition hover:bg-surface/10"
          >
            View Featured
          </Link>
        </div>
        <ul className="animate-fade-up-delay-2 mt-10 flex flex-wrap gap-6 text-sm text-surface/65">
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
            Authentic
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
            Fast Delivery
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
            Guaranteed
          </li>
        </ul>
      </div>
    </section>
  );
}
