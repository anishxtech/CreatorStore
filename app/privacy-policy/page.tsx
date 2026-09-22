import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-4 text-ink-muted leading-relaxed">
        <p>
          Creator Store respects your privacy. In this frontend demo, cart and
          order details are stored only in your browser via localStorage—they
          are not sent to a server.
        </p>
        <p>
          If you contact us by email or WhatsApp, we use that information only
          to respond to your request.
        </p>
        <p>
          We do not sell personal data. When a real backend is added later,
          this policy will be updated to describe how order data is processed
          and stored.
        </p>
      </div>
    </div>
  );
}
