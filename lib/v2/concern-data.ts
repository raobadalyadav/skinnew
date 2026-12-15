import dbConnect from "@/lib/db";
import Service from "@/models/Service";
import { CONCERNS, findConcern, type ConcernCard } from "@/lib/concerns";

// Read-only DB lookups for v2 concern pages. Same price rule as v1: "Treatment starts from"
// comes from the live 6-session variant; no confirmed price → no price line.

export interface LinkedService {
  slug: string;
  name: string;
  duration?: string;
  isCustomPricing: boolean;
  offerLabel?: string;
  variants: { name: string; price: number; sessions?: number; duration?: string }[];
  faqs: { question: string; answer: string }[];
  treatmentProtocol?: { recommendedProgram?: string; frequency?: string; duration?: string; downtime?: string };
  afterTreatment?: string[];
}

const ALL = Object.values(CONCERNS).flat();

function startingPrice(c: ConcernCard, services: LinkedService[]): number | undefined {
  if (!c.priceFrom) return undefined;
  const s = services.find((x) => x.slug === c.priceFrom!.slug);
  if (!s || s.isCustomPricing) return undefined;
  const prices = s.variants
    .filter((v) => v.price > 0 && (c.priceFrom!.sessions === undefined || v.sessions === c.priceFrom!.sessions))
    .map((v) => v.price);
  return prices.length ? Math.min(...prices) : undefined;
}

async function load(slugs: string[]): Promise<LinkedService[]> {
  if (!slugs.length) return [];
  await dbConnect();
  const docs = await Service.find({ slug: { $in: slugs }, isActive: true })
    .select("slug name duration isCustomPricing offerLabel variants faqs treatmentProtocol afterTreatment")
    .lean();
  return JSON.parse(JSON.stringify(docs));
}

export async function getAllConcernPrices(): Promise<Record<string, number>> {
  const services = await load([...new Set(ALL.flatMap((c) => (c.priceFrom ? [c.priceFrom.slug] : [])))]);
  const out: Record<string, number> = {};
  for (const c of ALL) {
    const p = startingPrice(c, services);
    if (p) out[c.id] = p;
  }
  return out;
}

export async function getConcernDetail(id: string) {
  const concern = findConcern(id);
  if (!concern) return null;
  const linkedSlug = concern.serviceSlug ?? concern.priceFrom?.slug;
  const services = await load(linkedSlug ? [linkedSlug] : []);
  return { concern, service: services[0] ?? null, price: startingPrice(concern, services) };
}
