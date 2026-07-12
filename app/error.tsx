"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    <main className="bg-black min-h-screen overflow-x-hidden flex flex-col pt-[100px] text-white">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-red-500 text-xs uppercase tracking-[0.3em] font-bold mb-4">System Error</p>
        <h1 className="font-serif text-[clamp(40px,8vw,80px)] leading-[1.1] mb-6">Something went wrong</h1>
        <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto mb-12">
          We encountered an unexpected error while processing your request. Our team has been notified.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <button 
            onClick={() => reset()}
            className="bg-white text-black px-10 py-5 rounded-full text-xs font-bold tracking-[0.2em] hover:scale-105 transition-transform uppercase"
          >
            Try Again
          </button>
          <a 
            href="/"
            className="border border-white/20 text-white px-10 py-5 rounded-full text-xs font-bold tracking-[0.2em] hover:bg-white/10 transition-colors uppercase"
          >
            Return Home
          </a>
        </div>
      </div>

      <Footer />
    </main>
  );
}
