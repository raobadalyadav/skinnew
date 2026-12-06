import { createHash, createHmac, timingSafeEqual } from "crypto";
import dbConnect from "@/lib/db";
import { Consultation } from "@/models/Consultation";

// PhonePe PG Standard Checkout v2, plain HTTPS (no SDK).
// Docs: developer.phonepe.com → payment-gateway → standard-checkout → api-reference
const PROD = process.env.PHONEPE_ENV !== "sandbox";
const AUTH_URL = PROD
  ? "https://api.phonepe.com/apis/identity-manager/v1/oauth/token"
  : "https://api-preprod.phonepe.com/apis/pg-sandbox/v1/oauth/token";
const PG_BASE = PROD ? "https://api.phonepe.com/apis/pg" : "https://api-preprod.phonepe.com/apis/pg-sandbox";

// INR. Set CONSULTATION_FEE in env to change it without a code change (redeploy needed).
// PhonePe only accepts payments that return to the onboarded URL (localhost → INTERNAL_SECURITY_BLOCK_1).
// The apex 308-redirects to www with the query intact.
export const PAYMENT_RETURN_ORIGIN = process.env.PHONEPE_RETURN_ORIGIN || "https://skinsbysrishti.com";

export const CONSULTATION_FEE = Number(process.env.CONSULTATION_FEE) || 2899;

let token: { value: string; expiresAt: number } | undefined;

async function authToken(): Promise<string> {
  // Refresh 5 minutes before expiry (expires_at is epoch seconds)
  if (token && token.expiresAt - 300 > Date.now() / 1000) return token.value;
  const res = await fetch(AUTH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.PHONEPE_CLIENT_ID ?? "",
      client_version: process.env.PHONEPE_CLIENT_VERSION ?? "1",
      client_secret: process.env.PHONEPE_CLIENT_SECRET ?? "",
      grant_type: "client_credentials",
    }),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error(`PhonePe auth failed (${res.status})`);
  token = { value: data.access_token, expiresAt: Number(data.expires_at) || Date.now() / 1000 + 3600 };
  return token.value;
}

async function pg(path: string, init: RequestInit = {}) {
  const res = await fetch(`${PG_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", Authorization: `O-Bearer ${await authToken()}` },
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`PhonePe ${path} failed (${res.status}): ${data.code ?? ""} ${data.message ?? ""}`);
  return data;
}

/** Creates a checkout order; returns the PhonePe page URL to send the customer to. */
export async function createPayment(opts: { merchantOrderId: string; amountInr: number; redirectUrl: string; udf1?: string }) {
  const data = await pg("/checkout/v2/pay", {
    method: "POST",
    body: JSON.stringify({
      merchantOrderId: opts.merchantOrderId,
      amount: Math.round(opts.amountInr * 100), // paise
      expireAfter: 1200,
      metaInfo: { udf1: (opts.udf1 ?? "").slice(0, 256) },
      paymentFlow: { type: "PG_CHECKOUT", merchantUrls: { redirectUrl: opts.redirectUrl } },
    }),
  });
  // Only ever send the customer to PhonePe's own https pages
  const url = URL.canParse(data.redirectUrl) ? new URL(data.redirectUrl) : null;
  if (!url || url.protocol !== "https:" || !/(^|\.)phonepe\.com$/.test(url.hostname)) {
    throw new Error("PhonePe returned an unexpected redirectUrl");
  }
  return { orderId: String(data.orderId ?? ""), redirectUrl: url.toString() };
}

export type OrderState = "PENDING" | "COMPLETED" | "FAILED";

/** Source of truth for a payment: the redirect and webhook only tell us to come and look. */
export async function orderStatus(merchantOrderId: string) {
  const data = await pg(`/checkout/v2/order/${encodeURIComponent(merchantOrderId)}/status?details=false`);
  const attempt = Array.isArray(data.paymentDetails) ? data.paymentDetails[0] : undefined;
  return {
    state: (["COMPLETED", "FAILED"].includes(data.state) ? data.state : "PENDING") as OrderState,
    amountPaise: Number(data.amount) || 0,
    orderId: String(data.orderId ?? ""),
    transactionId: String(attempt?.transactionId ?? ""),
    paymentMode: String(attempt?.paymentMode ?? ""),
  };
}

/** Proof the status-page visitor is the payer: ObjectId-based order ids are partly guessable. */
export function orderToken(merchantOrderId: string): string {
  return createHmac("sha256", process.env.NEXTAUTH_SECRET ?? "").update(`payment:${merchantOrderId}`).digest("hex").slice(0, 32);
}

export function isValidOrderToken(merchantOrderId: string, token: string | undefined): boolean {
  const expected = orderToken(merchantOrderId);
  return !!token && token.length === expected.length && timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

/** Webhook "SHA (username & password)" auth: Authorization = SHA256(username:password). */
export function isValidWebhookAuth(header: string | null): boolean {
  const user = process.env.PHONEPE_WEBHOOK_USERNAME;
  const pass = process.env.PHONEPE_WEBHOOK_PASSWORD;
  if (!header || !user || !pass) return false;
  const expected = createHash("sha256").update(`${user}:${pass}`).digest("hex");
  // Docs don't state the encoding/prefix: accept hex with an optional "SHA256 " prefix, any case
  const got = header.trim().replace(/^sha256\s+/i, "").toLowerCase();
  return got.length === expected.length && timingSafeEqual(Buffer.from(got), Buffer.from(expected));
}

/** Pulls the live order state from PhonePe into the Consultation record. Idempotent. */
export async function syncPayment(merchantOrderId: string) {
  await dbConnect();
  const c = await Consultation.findOne({ paymentOrderId: merchantOrderId });
  if (!c) return null;
  if (c.paymentState === "COMPLETED") return c;

  const s = await orderStatus(merchantOrderId);
  // Never mark paid unless PhonePe confirms the exact amount we priced
  const amountOk = s.amountPaise === Math.round((c.paymentAmount ?? 0) * 100);
  const state = s.state === "COMPLETED" && !amountOk ? "FAILED" : s.state;
  if (s.state === "COMPLETED" && !amountOk) console.error("[PHONEPE] amount mismatch", merchantOrderId, s.amountPaise);

  c.paymentState = state;
  c.paymentTxnId = s.transactionId;
  c.paymentMode = s.paymentMode;
  if (state === "COMPLETED") {
    c.paidAt = new Date();
    if (c.status === "pending") c.status = "booked";
  }
  await c.save();
  return c;
}
