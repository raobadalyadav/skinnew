"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TOPIC_LABEL, type BlogTopic, type V2Post } from "@/lib/v2/blog-topics";
import { cn } from "@/lib/utils";
import { Display, Label, Photo } from "./ui";

const PER_PAGE = 9;
const FALLBACK = "/v2/images/treatments-13.jpg";
type Topic = BlogTopic | "all";

// Search + topic filter + featured post + pagination (port of the design's blog script)
export default function BlogBrowser({ posts }: { posts: V2Post[] }) {
  const [topic, setTopic] = useState<Topic>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);

  const q = query.trim().toLowerCase();
  const list = useMemo(() => posts.filter((p) => (topic === "all" || p.topic === topic) && (!q || p.title.toLowerCase().includes(q))), [posts, topic, q]);
  const showFeatured = topic === "all" && !q && list.length > 0;
  const rest = showFeatured ? list.slice(1) : list;
  const pages = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const current = Math.min(page, pages - 1);
  const visible = rest.slice(current * PER_PAGE, current * PER_PAGE + PER_PAGE);
  const featured = list[0];
  const count = (t: Topic) => (t === "all" ? posts.length : posts.filter((p) => p.topic === t).length);
  const reset = (fn: () => void) => { fn(); setPage(0); };

  return (
    <>
      <div className="flex flex-col gap-6 px-[5vw] pb-10">
        <div className="relative max-w-[520px]">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <Search className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-taupe" strokeWidth={1.5} />
          <Input id="blog-search" type="search" placeholder="Search articles" value={query} onChange={(e) => reset(() => setQuery(e.target.value))}
            className="h-12 rounded-none border-0 border-b border-ink bg-transparent pl-7 font-garamond text-lg shadow-none focus-visible:ring-0 dark:bg-transparent" />
        </div>
        <ToggleGroup aria-label="Filter by topic" value={[topic]} onValueChange={(v) => v[0] && reset(() => setTopic(v[0] as Topic))} className="flex-wrap gap-2">
          {(["all", ...Object.keys(TOPIC_LABEL)] as Topic[]).map((t) => (
            <ToggleGroupItem key={t} value={t}
              className="h-auto rounded-full border border-silt bg-transparent px-4 py-2.5 font-jost text-[10px] font-medium uppercase tracking-[0.16em] text-ink hover:bg-transparent hover:text-ink data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-ivory">
              {t === "all" ? "All" : TOPIC_LABEL[t]} <span className="ml-1 opacity-60">{count(t)}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {showFeatured && featured && (
        <section className="px-[5vw] pb-16">
          <Link href={`/v2/blog/${featured.slug}`} className="group flex flex-col bg-ink text-ivory! md:flex-row">
            <Photo src={featured.coverImage || FALLBACK} alt={featured.coverImageAlt || ""} priority className="min-h-[300px] md:min-h-[420px] md:flex-[1.3]" />
            <div className="flex flex-col justify-center gap-5 px-8 py-10 md:flex-1 md:px-11 md:py-12">
              <Label className="text-sand">Latest · {TOPIC_LABEL[featured.topic]}</Label>
              <Display as="h2" className="text-[clamp(26px,2.8vw,40px)] leading-[1.1] text-ivory group-hover:underline group-hover:underline-offset-4">{featured.title}</Display>
              {featured.excerpt && <p className="font-garamond text-[17px] leading-[1.55] text-smoke">{featured.excerpt}</p>}
              <div className="mt-2 flex items-center justify-between gap-4 border-t border-[#3B322C] pt-[18px]">
                <Label className="text-mist">{featured.date} · By Srishti</Label>
                <Label className="flex items-center gap-2.5 text-ivory">Read <ArrowRight className="size-3.5" strokeWidth={1.5} /></Label>
              </div>
            </div>
          </Link>
        </section>
      )}

      <section className="px-[5vw] pb-10">
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-stone pb-5">
          <Label>{q ? `Results for “${query.trim()}”` : topic === "all" ? "All articles" : TOPIC_LABEL[topic]}</Label>
          <Label className="text-taupe" aria-live="polite">{list.length} {list.length === 1 ? "article" : "articles"}</Label>
        </div>
        {list.length === 0 ? (
          <div className="flex flex-col items-start gap-[18px] py-16">
            <Display as="h3" className="text-3xl">No articles found</Display>
            <p className="font-garamond text-lg text-bark">Try a different word, or browse all topics.</p>
            <Button variant="outline" onClick={() => reset(() => { setQuery(""); setTopic("all"); })}
              className="h-12 rounded-full border-ink bg-transparent px-7 font-jost text-[11px] uppercase tracking-[0.2em]">Clear search</Button>
          </div>
        ) : (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <Link key={p.slug} href={`/v2/blog/${p.slug}`} className="group flex flex-col gap-[18px] text-ink!">
                <Photo src={p.coverImage || FALLBACK} alt={p.coverImageAlt || ""} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-[4/3]" />
                <div className="flex flex-col gap-2.5">
                  <Label className="text-taupe">{TOPIC_LABEL[p.topic]} · {p.date}</Label>
                  <Display as="h3" className="text-[21px] leading-[1.18] group-hover:underline group-hover:underline-offset-4">{p.title}</Display>
                  <Label className="mt-1 flex items-center gap-2">Read article <ArrowRight className="size-3.5" strokeWidth={1.5} /></Label>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {pages > 1 && (
        <nav aria-label="Pagination" className="flex items-center justify-center gap-2.5 px-[5vw] pb-28 pt-10">
          <Button variant="outline" size="icon" aria-label="Previous page" disabled={current === 0} onClick={() => setPage(current - 1)} className="size-12 rounded-full border-ink bg-transparent">
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </Button>
          {Array.from({ length: pages }, (_, k) => (
            <Button key={k} variant="ghost" aria-current={k === current ? "page" : undefined} onClick={() => setPage(k)}
              className={cn("size-12 rounded-full font-jost text-[11px]", k === current && "bg-ink text-ivory hover:bg-ink hover:text-ivory")}>
              {String(k + 1).padStart(2, "0")}
            </Button>
          ))}
          <Button variant="outline" size="icon" aria-label="Next page" disabled={current === pages - 1} onClick={() => setPage(current + 1)} className="size-12 rounded-full border-ink bg-transparent">
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </Button>
        </nav>
      )}
    </>
  );
}
