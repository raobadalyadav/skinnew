import type { Metadata } from "next";
import LegalPage, { getLegalPage } from "@/components/v2/LegalPage";
import "./styles.css";

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

// Design shell from refund-policy.html; policy text is the live DB page (same as v1 /pages/refund-policy)
export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPage("refund-policy");
  return page ? { title: { absolute: page.seoTitle || `${page.title} | Skins by Srishti` }, description: page.seoDescription } : {};
}

export default function Page() {
  return <LegalPage slug="refund-policy" className="pg-refund-policy" />;
}
