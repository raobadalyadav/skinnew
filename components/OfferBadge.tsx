// Limited-period offer chip. Bright amber so it reads on dark image overlays; red is reserved for BEST SELLER.
export default function OfferBadge({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 bg-amber-400 text-black text-[10px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full ring-2 ring-amber-200/60 shadow-[0_4px_18px_rgba(251,191,36,0.55)] ${className}`}
    >
      <span className="relative flex w-2 h-2">
        <span className="absolute inline-flex w-full h-full rounded-full bg-black opacity-60 animate-ping" />
        <span className="relative inline-flex w-2 h-2 rounded-full bg-black" />
      </span>
      {label}
    </span>
  );
}

// ₹12,00,000 → "₹12 Lakh"; smaller amounts keep Indian grouping.
export function formatLakh(price: number): string {
  return price >= 100000 && price % 1000 === 0
    ? `₹${+(price / 100000).toFixed(2)} Lakh`
    : `₹${price.toLocaleString("en-IN")}`;
}
