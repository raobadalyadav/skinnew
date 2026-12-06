import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { isValidOrderToken, orderToken, syncPayment } from "@/lib/phonepe";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Payment Status | Skins By Srishti", robots: { index: false } };

const COPY = {
  COMPLETED: { Icon: CheckCircle2, title: "Payment Successful.", body: "Thank you. Your booking is confirmed and our concierge team will contact you shortly to schedule your visit." },
  PENDING: { Icon: Clock, title: "Payment Processing.", body: "Your bank hasn't confirmed the payment yet. This page updates when you refresh it; we'll also confirm with you directly." },
  FAILED: { Icon: XCircle, title: "Payment Failed.", body: "No money was taken, or any deducted amount will be refunded by your bank. Your request is saved — you can try again or our team will reach out." },
} as const;

export default async function PaymentStatus({ searchParams }: { searchParams: Promise<{ order?: string; t?: string }> }) {
  const { order, t } = await searchParams;
  const c = order && /^SBS-[a-f\d]{24}$/i.test(order) && isValidOrderToken(order, t) ? await syncPayment(order).catch(() => null) : null;
  const state = (c?.paymentState || "PENDING") as keyof typeof COPY;
  const { Icon, title, body } = c ? COPY[state] : { Icon: XCircle, title: "Payment Not Found.", body: "We couldn't find this payment. If money was deducted, please contact us with your transaction details." };

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 py-32">
      <div className="max-w-lg w-full text-center bg-background rounded-[2.5rem] p-10 md:p-14 border border-border shadow-2xl">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon size={40} className="text-primary" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-foreground mb-4">{title}</h1>
        <p className="text-muted-foreground mb-8">{body}</p>
        {c && (
          <dl className="text-sm text-left bg-muted/50 rounded-2xl p-5 mb-8 space-y-2">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Amount</dt><dd className="font-semibold">₹{Number(c.paymentAmount).toLocaleString("en-IN")}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">For</dt><dd className="font-semibold text-right">{c.paymentPurpose === "package" ? "Treatment package" : "Consultation fee"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Order ID</dt><dd className="font-mono text-xs">{c.paymentOrderId}</dd></div>
            {c.paymentTxnId && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Transaction</dt><dd className="font-mono text-xs">{c.paymentTxnId}</dd></div>}
          </dl>
        )}
        <div className="flex flex-wrap justify-center gap-4">
          {state === "PENDING" && c && (
            <Link href={`/payment/status?order=${c.paymentOrderId}&t=${orderToken(c.paymentOrderId!)}`} className="text-xs uppercase tracking-widest font-bold px-6 py-4 rounded-2xl bg-black text-white! dark:bg-white dark:text-black!">Refresh Status</Link>
          )}
          {state === "FAILED" && (
            <Link href="/contact" className="text-xs uppercase tracking-widest font-bold px-6 py-4 rounded-2xl bg-black text-white! dark:bg-white dark:text-black!">Try Again</Link>
          )}
          <Link href="/" className="text-xs uppercase tracking-widest font-bold px-6 py-4 rounded-2xl border border-border">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
