import { PillLink } from "@/components/v2/ui";

export default function NotFound() {
  return (
    <main className="min-h-screen overflow-x-hidden flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-ink text-[11px] font-jost uppercase tracking-[0.3em] font-bold mb-4">Error 404</p>
        <h1 className="font-bodoni text-[clamp(48px,6vw,96px)] uppercase leading-[1] mb-6 text-ink">Not Found</h1>
        <p className="font-garamond text-[17px] leading-[1.55] text-bark max-w-md mx-auto mb-12">
          The page you are looking for does not exist, has been removed, or is temporarily unavailable.
        </p>
        <PillLink href="/" arrow>Return Home</PillLink>
      </div>
    </main>
  );
}
