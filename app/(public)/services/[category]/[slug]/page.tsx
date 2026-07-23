import { Metadata } from "next";
import dbConnect from "@/lib/db";
import Service from "@/models/Service";
import ServiceDetailView from "./ServiceDetailView";

export async function generateMetadata(
  { params }: { params: Promise<{ category: string; slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  await dbConnect();

  const service = await Service.findOne({ slug, isActive: true }).lean<any>();
  if (!service) return {};

  const title = service.seoTitle || `${service.name} | Skins by Srishti`;
  const description =
    service.seoDescription ||
    service.tagline ||
    service.description?.slice(0, 160) ||
    undefined;
  const keywords = [service.focusKeyword, ...(service.secondaryKeywords || [])].filter(Boolean);
  const canonical = `/services/${service.signatureCategory || service.category}/${service.slug}`;
  const image = service.gifsWomen?.[0] || service.gifsMen?.[0] || service.image || undefined;

  return {
    title,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default function ServiceDetailPage() {
  return <ServiceDetailView />;
}
