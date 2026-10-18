import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SEO_SOURCE } from "./seo-pages-source";

// Per-page SEO from the embedded brief: metadata + hidden (sr-only) content + FAQ schema,
// following the site's existing crawler-only SEO block pattern.

interface Faq { question: string; answer: string }
interface SeoPage {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  body: string[];
  faqs: Faq[];
}

const toPath = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?skinsbysrishti\.com/, "").replace(/\/$/, "") || "/";
const strip = (s: string) => s.replace(/\*\*/g, "").trim();

// "**Label:**" followed by the value on the same or the next non-blank line
function valueAfter(lines: string[], label: string): string {
  const i = lines.findIndex((l) => l.startsWith(`**${label}:**`));
  if (i < 0) return "";
  const inline = strip(lines[i].slice(label.length + 5));
  return inline || strip(lines.slice(i + 1).find((l) => l) || "");
}

function parse(source: string): Map<string, SeoPage> {
  const pages = new Map<string, SeoPage>();
  // Markdown escapes (\. \+ \://) are plain characters here
  const text = source.replace(/\\(.)/g, "$1");

  for (const segment of text.split(/\n---\n/)) {
    const lines = segment.split("\n").map((l) => l.trim());
    const urlIdx = lines.findIndex((l) => l.startsWith("**URL:**"));
    if (urlIdx < 0) continue;
    const url = lines.slice(urlIdx + 1).find((l) => l)?.match(/\((https?:[^)]+)\)/)?.[1];
    if (!url) continue;

    const supStart = lines.findIndex((l) => l.startsWith("**Supporting Keywords:**"));
    const titleIdx = lines.findIndex((l) => l.startsWith("**SEO Title:**"));
    const supporting = supStart < 0 ? [] : lines.slice(supStart + 1, titleIdx).filter((l) => l.startsWith("* ")).map((l) => l.slice(2).trim());

    const descIdx = lines.findIndex((l) => l.startsWith("**Meta Description:**"));
    const bodyStart = lines.findIndex((l, i) => i > descIdx && l.startsWith("# "));
    const body = bodyStart < 0 ? [] : lines.slice(bodyStart);

    pages.set(toPath(url), {
      path: toPath(url),
      title: valueAfter(lines, "SEO Title"),
      description: valueAfter(lines, "Meta Description"),
      keywords: [valueAfter(lines, "Primary Keyword"), ...supporting].filter(Boolean),
      body,
      faqs: extractFaqs(body),
    });
  }
  return pages;
}

function extractFaqs(body: string[]): Faq[] {
  const faqs: Faq[] = [];
  let inFaq = false;
  for (const line of body) {
    if (/^#{1,2} /.test(line)) { inFaq = /faq|frequently asked/i.test(line); continue; }
    if (!inFaq) continue;
    if (line.startsWith("### ")) faqs.push({ question: strip(line.slice(4)), answer: "" });
    else if (line.startsWith("**Internal Link")) inFaq = false;
    else if (line && faqs.length) {
      const last = faqs[faqs.length - 1];
      last.answer = [last.answer, strip(line)].filter(Boolean).join(" ");
    }
  }
  return faqs.filter((f) => f.answer);
}

const PAGES = parse(SEO_SOURCE);

export function getSeoPage(path: string): SeoPage | undefined {
  return PAGES.get(path);
}

// Brief metadata wins over the fallback; fallback keeps extras like OG images.
export function seoMetadata(path: string, fallback: Metadata = {}): Metadata {
  const page = PAGES.get(path);
  if (!page) return fallback;
  return {
    ...fallback,
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { ...fallback.alternates, canonical: path },
    openGraph: { ...fallback.openGraph, title: page.title, description: page.description, url: path },
  };
}

// ── Rendering ──────────────────────────────────────────────────────────────────
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).filter(Boolean).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={i} href={toPath(link[2])}>{link[1].startsWith("http") ? toPath(link[1]) : link[1]}</a>;
    return part;
  });
}

function renderBody(body: string[]): ReactNode[] {
  const out: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const items = list.items.map((it, i) => <li key={i}>{inline(it)}</li>);
    out.push(list.ordered ? <ol key={out.length}>{items}</ol> : <ul key={out.length}>{items}</ul>);
    list = null;
  };

  for (const line of body) {
    const bullet = line.match(/^\* (.+)/);
    const numbered = line.match(/^\d+\. (.+)/);
    if (bullet || numbered) {
      const ordered = !!numbered;
      if (list && list.ordered !== ordered) flush();
      list ??= { ordered, items: [] };
      list.items.push((bullet || numbered)![1]);
      continue;
    }
    flush();
    if (!line || /^\*\*Internal Link \d+:\*\*$/.test(line) || /^## \*\*Internal Links\*\*$/.test(line)) continue;

    const heading = line.match(/^(#{1,3}) (.+)/);
    // Demoted one level: the visible page already owns the <h1>
    if (heading) {
      const Tag = (["h2", "h3", "h4"] as const)[heading[1].length - 1];
      out.push(<Tag key={out.length}>{strip(heading[2])}</Tag>);
      continue;
    }
    const internal = line.match(/^\*\*(.+?)\*\*\s*→\s*\[[^\]]*\]\(([^)]+)\)/);
    if (internal) {
      out.push(<p key={out.length}><a href={toPath(internal[2])}>{internal[1]}</a></p>);
      continue;
    }
    out.push(<p key={out.length}>{inline(line)}</p>);
  }
  flush();
  return out;
}

export function SeoContent({ path }: { path: string }) {
  const page = PAGES.get(path);
  if (!page) return null;

  const faqSchema = page.faqs.length > 0 && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      {/* SEO Content Block (Hidden from UI, visible to crawlers) */}
      <section className="sr-only">{renderBody(page.body)}</section>
    </>
  );
}
