import { Metadata } from "next";
import dbConnect from "@/lib/db";
import Service from "@/models/Service";
import ServiceDetailView from "./ServiceDetailView";
import { notFound } from "next/navigation";
import { getSeoPage, SeoContent, seoMetadata } from "@/lib/seo";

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

  // Thin/duplicate variant pages (e.g. GFC+MNRF, GFC+Amino Acids) lack unique
  // SEO content like seoIntro/seoWhatIsIt. Mark them noindex to avoid
  // diluting topical authority across near-identical pages.
  const isThinPage = (!service.seoIntro || !service.seoWhatIsIt) && !getSeoPage(canonical);

  return seoMetadata(canonical, {
    title,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical },
    robots: isThinPage ? 'noindex' : undefined,
    openGraph: {
      title,
      description,
      url: canonical,
      images: image ? [{ url: image }] : undefined,
    },
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { slug, category } = await params;
  await dbConnect();
  let service = await Service.findOne({ slug, isActive: true }).lean<any>();
  
  if (!service) {
    notFound();
  }
  
  // Deep serialize Mongoose ObjectIDs for Next.js client component boundary
  service = JSON.parse(JSON.stringify(service));
  
  const canonical = `/services/${service.signatureCategory || service.category}/${service.slug}`;
  const hasBrief = !!getSeoPage(canonical);

  return (
    <>
      <ServiceDetailView initialData={service} categoryPath={category} hideLegacySeo={hasBrief} />
      <SeoContent path={canonical} />
    </>
  );
}
