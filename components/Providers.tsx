"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GenderProvider } from "@/context/GenderContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
        <GenderProvider>
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </GenderProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
