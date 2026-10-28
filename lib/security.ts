import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import sanitize from "sanitize-html";
import { authOptions } from "@/lib/auth";

// Server-side guards for API routes. The admin UI only checks login in the browser, so every
// write/sensitive API must verify the session itself.

export type StaffRole = "ADMIN" | "STAFF";
export interface Staff { id: string; email?: string | null; role: StaffRole }

/** The signed-in admin/staff user for this request, or null. Roles are compared case-insensitively. */
export async function getStaff(): Promise<Staff | null> {
  const session = await getServerSession(authOptions);
  const user = session?.user as { id?: string; email?: string | null; role?: string } | undefined;
  const role = user?.role?.toUpperCase();
  if (!user?.id || (role !== "ADMIN" && role !== "STAFF")) return null;
  return { id: user.id, email: user.email, role };
}

/** For route handlers: returns a 401/403 response to send back, or null when allowed. */
export async function requireStaff(opts: { adminOnly?: boolean } = {}): Promise<NextResponse | null> {
  const staff = await getStaff();
  if (!staff) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  if (opts.adminOnly && staff.role !== "ADMIN") return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  return null;
}

// ── Rate limiting ────────────────────────────────────────────────────────────
// ponytail: in-memory, per server instance — on serverless each warm instance keeps its own
// window, so this stops scripted floods from one client but is not a global limit. Move to a
// shared store (e.g. Upstash Redis) if abuse continues across instances.
const hits = new Map<string, number[]>();

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

/** true when the caller is over `limit` requests within `windowMs` for this bucket. */
export function isRateLimited(req: Request, bucket: string, limit: number, windowMs: number): boolean {
  const key = `${bucket}:${clientIp(req)}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > windowMs) hits.delete(k);
  return recent.length > limit;
}

export const tooManyRequests = () =>
  NextResponse.json({ success: false, message: "Too many requests. Please try again in a little while." }, { status: 429 });

// ── HTML sanitising ──────────────────────────────────────────────────────────
// Rich-text from the admin editor (blogs, pages) is rendered as HTML; strip scripts, event
// handlers and javascript: URLs while keeping the editor's formatting, images and links.
const SANITIZE_OPTIONS: sanitize.IOptions = {
  allowedTags: sanitize.defaults.allowedTags.concat(["img", "h1", "h2", "figure", "figcaption", "span", "u", "s", "mark"]),
  allowedAttributes: {
    ...sanitize.defaults.allowedAttributes,
    "*": ["id", "class", "style"],
    a: ["href", "name", "target", "rel", "title"],
    img: ["src", "alt", "title", "width", "height", "loading"],
  },
  allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  transformTags: { a: sanitize.simpleTransform("a", { rel: "noopener noreferrer" }) },
};

export const sanitizeRichText = (html: string) => sanitize(html ?? "", SANITIZE_OPTIONS);
