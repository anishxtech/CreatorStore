import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-hero-deep text-surface">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/products/hero.svg"
          alt=""
          fill
          priority
          className="animate-hero-drift object-cover object-[70%_center]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-hero-deep via-hero-deep/88 to-hero-deep/20" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[min(90vh,820px)] max-w-6xl flex-col justify-center px-4 pb-28 pt-20 sm:px-6">
        <p className="animate-fade-up font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.95] tracking-[-0.03em] text-accent-soft">
          Online Store
        </p>
        <h1 className="animate-fade-up-delay mt-5 max-w-[14ch] font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-surface">
          Elevate your content craft
        </h1>
        <p className="animate-fade-up-delay-2 mt-5 max-w-md text-base leading-relaxed text-surface/70 sm:text-lg">
          Professional-grade tripods, lights, and stands—built for creators who
          want clean shots without the fuss.
        </p>
        <div className="animate-fade-up-delay-2 mt-9 flex flex-wrap items-center gap-3">
          <Link href="/products" className="btn-primary">
            Shop collection
          </Link>
          <Link href="#featured" className="btn-ghost">
            View featured
          </Link>
        </div>
        <p className="animate-fade-up-delay-2 mt-10 text-sm tracking-wide text-surface/45">
          Authentic gear · Fast delivery across Nepal · Cash on delivery
        </p>
      </div>
    </section>
  );
}
