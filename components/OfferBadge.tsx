// Limited-period offer chip. Gold on purpose: red is reserved for BEST SELLER.
export default function OfferBadge({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full shadow-[0_4px_14px_rgba(202,163,86,0.4)] ${className}`}
    >
      <span className="relative flex w-2 h-2">
        <span className="absolute inline-flex w-full h-full rounded-full bg-white opacity-75 animate-ping" />
        <span className="relative inline-flex w-2 h-2 rounded-full bg-white" />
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
