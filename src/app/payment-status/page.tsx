"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  RefreshCw,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import {
  buildPaymentWhatsAppUrl,
  getPendingOrderContext,
  launchWhatsAppUrl,
} from "@/lib/cashfreeClient";

interface VerifyResponse {
  order_id: string;
  cf_order_id?: string | number;
  order_status: string;
  isPaid: boolean;
  order_amount: number;
  order_currency: string;
  customer_details?: {
    customer_name?: string;
    customer_phone?: string;
    customer_email?: string;
  };
  order_note?: string;
  cf_payment_id?: string | null;
  payment_method?: string | null;
  error?: string;
}

function PaymentStatusContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id")?.trim() || "";

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<VerifyResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>("");
  const autoRedirectedRef = useRef(false);

  const verifyOrder = useCallback(async () => {
    if (!orderId) {
      setError("Order ID missing in URL.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/cashfree/verify-order?order_id=${encodeURIComponent(orderId)}`,
        { cache: "no-store" }
      );
      const json = (await res.json().catch(() => ({}))) as VerifyResponse;

      if (!res.ok) {
        setError(json.error || "Unable to verify payment status right now.");
        setLoading(false);
        return;
      }

      setData(json);

      const saved = getPendingOrderContext(orderId);
      const fullName =
        saved?.fullName || json.customer_details?.customer_name || "Guest User";
      const phone = saved?.phone || json.customer_details?.customer_phone || "";
      const waUrl = buildPaymentWhatsAppUrl({
        fullName,
        phone,
        countryCode: saved?.countryCode || "",
        email: saved?.email || json.customer_details?.customer_email || "",
        categories: saved?.categories || [],
        planLabel: saved?.planLabel || json.order_note || "Support Session / Programme",
        amount: json.order_amount ?? saved?.amount ?? "",
        currency: json.order_currency || saved?.currency || "INR",
        orderId: json.order_id,
        cfPaymentId: json.cf_payment_id,
        isPaid: json.isPaid,
        isTest: saved?.isTest,
        isChildRequest: saved?.isChildRequest,
        guardianName: saved?.guardianName,
        age: saved?.age,
        additionalMessage: saved?.additionalMessage,
      });

      setWhatsappUrl(waUrl);

      if (json.isPaid && !autoRedirectedRef.current) {
        autoRedirectedRef.current = true;
        setTimeout(() => {
          launchWhatsAppUrl(waUrl);
        }, 700);
      }
    } catch {
      setError("Network error while verifying your Cashfree payment.");
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    verifyOrder();
  }, [verifyOrder]);

  return (
    <main className="min-h-[82vh] bg-cream-bg pt-24 pb-20 px-4">
      <div className="max-w-xl mx-auto">
        {loading ? (
          <div className="bg-warm-white rounded-3xl border border-soft-sage/35 p-8 sm:p-10 text-center space-y-4 shadow-sm">
            <Loader2 className="w-10 h-10 text-muted-green animate-spin mx-auto" />
            <h1 className="text-2xl font-serif font-bold text-dark-charcoal">
              Verifying Your Payment...
            </h1>
            <p className="text-sm text-dark-charcoal/70">
              Confirming transaction <span className="font-mono font-semibold">{orderId}</span> with Cashfree.
            </p>
          </div>
        ) : error ? (
          <div className="bg-warm-white rounded-3xl border border-red-200 p-8 sm:p-10 text-center space-y-5 shadow-sm">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
            <div className="space-y-1.5">
              <h1 className="text-2xl font-serif font-bold text-dark-charcoal">
                Could Not Verify Payment
              </h1>
              <p className="text-sm text-red-700">{error}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {orderId && (
                <button
                  type="button"
                  onClick={verifyOrder}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dark-charcoal text-white text-sm font-semibold hover:bg-muted-green transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Check Again</span>
                </button>
              )}
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-soft-sage/50 text-sm font-semibold text-dark-charcoal hover:bg-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return Home</span>
              </Link>
            </div>
          </div>
        ) : data?.isPaid ? (
          <div className="bg-warm-white rounded-3xl border border-emerald-200 p-7 sm:p-10 text-center space-y-6 shadow-md">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Cashfree Payment Confirmed</span>
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-dark-charcoal">
                Payment Successful!
              </h1>
              <p className="text-sm text-dark-charcoal/75">
                Thank you. Your WhatsApp confirmation message is ready &mdash; click below if WhatsApp didn&apos;t open automatically.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-soft-sage/30 p-4 text-left text-xs sm:text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-dark-charcoal/60">Order ID</span>
                <span className="font-mono font-semibold">{data.order_id}</span>
              </div>
              {data.cf_payment_id && (
                <div className="flex justify-between">
                  <span className="text-dark-charcoal/60">Cashfree Payment ID</span>
                  <span className="font-mono font-semibold">{data.cf_payment_id}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-dark-charcoal/60">Amount Paid</span>
                <span className="font-bold text-emerald-700">
                  {data.order_currency === "INR" ? "₹" : `${data.order_currency} `}
                  {data.order_amount}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-charcoal/60">Status</span>
                <span className="font-bold text-emerald-700">{data.order_status}</span>
              </div>
            </div>

            <div className="space-y-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send Payment Confirmation on WhatsApp</span>
                </a>
              )}
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-dark-charcoal/70 hover:text-dark-charcoal"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to The Inner Compass 23</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-warm-white rounded-3xl border border-amber-200 p-7 sm:p-10 text-center space-y-5 shadow-sm">
            <AlertCircle className="w-12 h-12 text-amber-600 mx-auto" />
            <div className="space-y-1.5">
              <h1 className="text-2xl font-serif font-bold text-dark-charcoal">
                Payment Status: {data?.order_status || "PENDING"}
              </h1>
              <p className="text-sm text-dark-charcoal/75">
                If money was deducted, click &ldquo;Re-check Status&rdquo; below, or message our team directly on WhatsApp with Order ID{" "}
                <span className="font-mono font-semibold">{data?.order_id}</span>.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={verifyOrder}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-dark-charcoal text-white text-sm font-semibold hover:bg-muted-green transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Re-check Status</span>
              </button>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:bg-[#20bd5a] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message Team on WhatsApp</span>
                </a>
              )}
              <Link
                href="/test-payment"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-soft-sage/50 text-sm font-semibold text-dark-charcoal hover:bg-white transition-colors"
              >
                <span>Try ₹1 Test Pay</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function PaymentStatusPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-bg">
      <Suspense
        fallback={
          <main className="min-h-[82vh] bg-cream-bg pt-24 pb-20 px-4 flex items-center justify-center">
            <div className="bg-warm-white rounded-3xl border border-soft-sage/35 p-8 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-muted-green animate-spin mx-auto" />
              <p className="text-sm text-dark-charcoal/70">Loading payment verification...</p>
            </div>
          </main>
        }
      >
        <PaymentStatusContent />
      </Suspense>
    </div>
  );
}
