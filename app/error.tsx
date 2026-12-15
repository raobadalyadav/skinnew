"use client";

import { useEffect } from "react";
import { PillLink, pill } from "@/components/v2/ui";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen overflow-x-hidden flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-ink text-[11px] font-jost uppercase tracking-[0.3em] font-bold mb-4">System Error</p>
        <h1 className="font-bodoni text-[clamp(40px,6vw,72px)] uppercase leading-[1.1] mb-6 text-ink">Something went wrong</h1>
        <p className="font-garamond text-[17px] leading-[1.55] text-bark max-w-md mx-auto mb-12">
          We encountered an unexpected error while processing your request. Our team has been notified.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <button onClick={() => reset()} className={cn(pill({ tone: "dark" }), "inline-flex items-center gap-3.5")}>
            Try Again <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
          <PillLink href="/" tone="outline">Return Home</PillLink>
        </div>
      </div>
    </main>
  );
}
