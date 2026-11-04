"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_FLAGS } from "@/lib/site-flags";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
    <main className="min-h-screen overflow-x-hidden flex flex-col pt-[100px]">
      {SITE_FLAGS.showHeader && <Navbar />}
      
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-red-500 text-xs uppercase tracking-[0.3em] font-bold mb-4">System Error</p>
        <h1 className="font-serif text-[clamp(40px,8vw,80px)] leading-[1.1] mb-6">Something went wrong</h1>
        <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto mb-12">
          We encountered an unexpected error while processing your request. Our team has been notified.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Button 
            onClick={() => reset()}
            className="bg-foreground text-background px-10 py-5 h-auto rounded-full text-xs font-bold tracking-[0.2em] hover:scale-105 transition-transform uppercase border border-foreground"
          >
            Try Again
          </Button>
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "border border-border text-foreground px-10 py-5 h-auto rounded-full text-xs font-bold tracking-[0.2em] hover:bg-muted transition-colors uppercase")}>
            Return Home
          </Link>
        </div>
      </div>

      {SITE_FLAGS.showFooter && <Footer legalOnly={!SITE_FLAGS.showFullFooter} />}
    </main>
  );
}
