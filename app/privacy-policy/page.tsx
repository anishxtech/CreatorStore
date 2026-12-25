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
          Creator Store respects your privacy. Your cart is saved only in your
          own browser. This website does not store your order details.
        </p>
        <p>
          When you order, your name, phone number, address, and order are placed
          in a WhatsApp message that you send to us. We use them to confirm and
          deliver your order. WhatsApp handles that message under its own
          privacy policy.
        </p>
        <p>
          If you contact us by email or WhatsApp, we use that information only
          to respond to you. We do not sell personal data.
        </p>
      </div>
    </div>
  );
}
