import type { Metadata } from "next";
import { Suspense } from "react";
import TrackClient from "./track-client";

export const metadata: Metadata = {
  title: "Track Order",
};

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg px-4 py-16 text-ink-muted">
          Loading…
        </div>
      }
    >
      <TrackClient />
    </Suspense>
  );
}
