import { formatRs } from "@/lib/format";
import { site } from "@/lib/site";

const steps = [
  {
    title: "Choose your gear",
    text: "Pick a color and add it to your cart. No account needed.",
  },
  {
    title: "Send it on WhatsApp",
    text: "Fill in your address and we write the order message for you.",
  },
  {
    title: "Pay when it arrives",
    text: `Cash on delivery across Nepal. Delivery is ${formatRs(site.shipping)}.`,
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="rounded-[1.75rem] bg-hero-deep px-6 py-10 text-surface sm:px-10 sm:py-14">
        <h2 className="font-display text-2xl tracking-[-0.02em] sm:text-3xl">
          How ordering works
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 md:block">
              <span
                aria-hidden
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent font-semibold text-accent-fg"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold md:mt-5">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-surface/70">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
