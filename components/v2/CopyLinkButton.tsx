"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export default function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); } catch { /* clipboard blocked — the share links still work */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <button type="button" onClick={copy} aria-label="Copy link" className="flex size-12 items-center justify-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-ivory">
        {copied ? <Check className="size-4" strokeWidth={1.5} /> : <Link2 className="size-4" strokeWidth={1.5} />}
      </button>
      <span role="status" className="sr-only">{copied ? "Link copied" : ""}</span>
    </>
  );
}
