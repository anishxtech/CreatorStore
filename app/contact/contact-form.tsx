"use client";

import type { FormEvent } from "react";
import { whatsappUrl } from "@/lib/site";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-base outline-none focus:border-accent sm:text-sm";

export function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const message = String(form.get("message") || "").trim();
    window.open(
      whatsappUrl(`Hi, this is ${name}.\n\n${message}`),
      "_blank",
      "noopener",
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-10 space-y-4 rounded-2xl border border-line bg-surface p-6"
    >
      <div>
        <label htmlFor="name" className="text-sm font-medium text-ink">
          Your name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          maxLength={80}
          pattern=".*\S.*"
          title="Enter your name"
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={600}
          required
          className={fieldClass}
        />
      </div>
      <button type="submit" className="btn-primary">
        Send on WhatsApp
      </button>
    </form>
  );
}
