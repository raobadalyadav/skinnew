"use client";

import React from "react";
import { usePathname } from "next/navigation";

/** Pages pad their tops to clear the fixed navbar, so reclaim that band while the navbar is hidden.
 *  The homepage hero is full-bleed and pinned — it adjusts its own padding instead. */
export default function NoHeaderOffset({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") return <>{children}</>;
  return <div className="-mt-16 md:-mt-[72px]">{children}</div>;
}
