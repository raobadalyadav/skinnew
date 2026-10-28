"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Before/after drag comparison: the "before" image is clipped to the slider position
export default function CompareSlider({ before, after, beforeAlt = "", afterAlt = "", className }:
  { before: string; after: string; beforeAlt?: string; afterAlt?: string; className?: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className={cn("relative overflow-hidden rounded bg-[#A8714F]", className)}>
      <Image src={after} alt={afterAlt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
      <Image src={before} alt={beforeAlt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span aria-hidden className="absolute inset-y-0 w-px bg-ivory" style={{ left: `${pos}%` }} />
      <span aria-hidden className="absolute top-1/2 -ml-6 -mt-6 flex size-12 items-center justify-center rounded-full bg-cream text-ink" style={{ left: `${pos}%` }}>
        <ChevronsLeftRight className="size-[18px]" strokeWidth={1.5} />
      </span>
      <span className="absolute bottom-3.5 left-3.5 rounded-sm bg-ink px-2.5 py-1.5 font-jost text-[9px] font-medium uppercase tracking-[0.2em] text-ivory">Before</span>
      <span className="absolute bottom-3.5 right-3.5 rounded-sm bg-ink px-2.5 py-1.5 font-jost text-[9px] font-medium uppercase tracking-[0.2em] text-ivory">After</span>
      <input
        type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Before and after comparison"
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
