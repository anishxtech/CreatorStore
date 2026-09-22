import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-hero-deep text-surface">
      {/* Atmosphere — not the main visual */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_40%,#1a3d32_0%,transparent_55%),radial-gradient(ellipse_60%_50%_at_85%_30%,#0f2e26_0%,transparent_50%)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent md:h-32" />
      </div>

      <div className="relative mx-auto grid min-h-[min(78vh,700px)] max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
        {/* Copy */}
        <div className="max-w-xl">
          <p className="animate-fade-up font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.95] tracking-[-0.03em] text-accent-soft">
            Creator Store
          </p>
          <h1 className="animate-fade-up-delay mt-4 font-display text-[clamp(1.75rem,3.8vw,2.85rem)] leading-[1.1] tracking-[-0.02em] text-surface">
            Elevate your content craft
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-md text-[15px] leading-relaxed text-surface/70 sm:text-base">
            Professional-grade tripods, lights, and stands—built for creators
            who want clean shots without the fuss.
          </p>
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <Link href="/products" className="btn-primary">
              Shop collection
            </Link>
            <Link href="#featured" className="btn-ghost">
              View featured
            </Link>
          </div>
          <p className="animate-fade-up-delay-2 mt-8 text-xs tracking-wide text-surface/45 sm:text-sm">
            Authentic gear · Fast delivery across Nepal · Cash on delivery
          </p>
        </div>

        {/* Dominant product visual — stays fully in frame on Windows desktops */}
        <div className="animate-fade-up-delay relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-hero-mid ring-1 ring-white/10">
            <Image
              src="/products/hero-product.svg"
              alt="Creator tripod and light"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 480px"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-hero-deep/35 via-transparent to-transparent" />
          </div>
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-accent/15 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
