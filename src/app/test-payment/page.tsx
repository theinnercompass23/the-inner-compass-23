"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Zap,
  ShieldCheck,
  CreditCard,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import { COUNTRY_CODES, SUPPORT_CATEGORIES } from "@/lib/constants";
import {
  FastPaymentOutcome,
  launchWhatsAppUrl,
  preloadCashfree,
  startFastCashfreePayment,
} from "@/lib/cashfreeClient";

export default function TestPaymentPage() {
  const [fullName, setFullName] = useState("");
  const [dialCode, setDialCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [issue, setIssue] = useState<string>(SUPPORT_CATEGORIES[0].label);
  const [customNote, setCustomNote] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<FastPaymentOutcome | null>(null);

  useEffect(() => {
    preloadCashfree().catch(() => {});
  }, []);

  const handleTestPay = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setOutcome(null);

    const cleanDigits = phone.replace(/\D/g, "");
    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your name (minimum 2 characters).");
      return;
    }
    if (cleanDigits.length < 6 || cleanDigits.length > 15) {
      setErrorMsg("Please enter a valid 6–15 digit WhatsApp number.");
      return;
    }
    if (!issue.trim()) {
      setErrorMsg("Please select or enter an issue/concern.");
      return;
    }

    setIsPaying(true);

    try {
      // Log lead silently without delaying Cashfree checkout launch
      fetch("/api/submit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          age: 26,
          countryCode: dialCode,
          phone: cleanDigits,
          email: email.trim(),
          categories: [issue],
          additionalMessage: `₹1 Live Cashfree Test Payment. ${customNote.trim()}`.trim(),
          consent: true,
        }),
      }).catch(() => {});

      const res = await startFastCashfreePayment({
        fullName: fullName.trim(),
        phone: cleanDigits,
        countryCode: dialCode,
        email: email.trim(),
        categories: [issue],
        planId: "test-1-inr",
        planLabel: "₹1 Live Verification Test",
        amount: 1,
        currency: "INR",
        inrAmount: 1,
        additionalMessage: customNote.trim(),
        isTest: true,
      });

      setOutcome(res);

      if (res.status === "PAID") {
        setTimeout(() => {
          launchWhatsAppUrl(res.whatsappUrl);
        }, 600);
      } else if (res.status === "FAILED" || res.status === "CLOSED") {
        setErrorMsg(
          res.error || "Payment window closed before completion. You can retry anytime."
        );
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not start Cashfree ₹1 test checkout."
      );
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-bg text-dark-charcoal">
      <main className="flex-1 pt-14 pb-20 px-4">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300/80 text-amber-950 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-amber-700" />
              <span>Cashfree Production Live Test &bull; ₹1 Only</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-dark-charcoal">
              ₹1 Quick Verification Checkout
            </h1>
            <p className="text-sm text-dark-charcoal/75 max-w-md mx-auto">
              Enter your Name, WhatsApp Number, and Concern to test live Cashfree checkout. Immediately after ₹1 payment succeeds, WhatsApp opens with your confirmed receipt.
            </p>
          </div>

          <div className="bg-warm-white rounded-3xl border border-soft-sage/40 shadow-lg p-6 sm:p-8">
            {outcome?.status === "PAID" ? (
              <div className="text-center space-y-5 py-2">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-2xl font-serif font-bold text-dark-charcoal">
                    ₹1 Test Payment Verified!
                  </h2>
                  <p className="text-sm text-dark-charcoal/75">
                    Cashfree confirmed your live ₹1 payment. Redirecting you to WhatsApp with the payment confirmation message...
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-soft-sage/30 p-4 text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-dark-charcoal/60">Order ID</span>
                    <span className="font-mono font-semibold">{outcome.orderId}</span>
                  </div>
                  {outcome.cfPaymentId && (
                    <div className="flex justify-between">
                      <span className="text-dark-charcoal/60">Payment ID</span>
                      <span className="font-mono font-semibold">{outcome.cfPaymentId}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-dark-charcoal/60">Amount</span>
                    <span className="font-bold text-emerald-700">₹{outcome.amount} INR</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-charcoal/60">Concern</span>
                    <span className="font-medium">{issue}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={outcome.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Open WhatsApp Confirmation Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setOutcome(null);
                      setErrorMsg(null);
                    }}
                    className="w-full py-2.5 px-4 rounded-full border border-soft-sage/45 text-xs font-semibold text-dark-charcoal/80 hover:bg-white transition-colors cursor-pointer"
                  >
                    Run Another ₹1 Test
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleTestPay} className="space-y-4">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      Test Order Amount
                    </div>
                    <div className="text-xs text-emerald-800/80">
                      Instant UPI / Card / NetBanking verification
                    </div>
                  </div>
                  <div className="text-2xl font-serif font-bold text-emerald-800">₹1</div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="test-name" className="text-xs font-semibold text-dark-charcoal">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="test-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-soft-sage/45 text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="test-phone" className="text-xs font-semibold text-dark-charcoal">
                    WhatsApp Number <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <select
                      aria-label="Country code"
                      value={dialCode}
                      onChange={(e) => setDialCode(e.target.value)}
                      className="w-28 px-2.5 py-3 rounded-xl bg-white border border-soft-sage/45 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={`${c.code}-${c.country}`} value={c.code}>
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                    <input
                      id="test-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit WhatsApp number"
                      className="flex-1 px-4 py-3 rounded-xl bg-white border border-soft-sage/45 text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="test-issue" className="text-xs font-semibold text-dark-charcoal">
                    Issue / Concern <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="test-issue"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-soft-sage/45 text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                  >
                    {SUPPORT_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.label}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="test-email" className="text-xs font-semibold text-dark-charcoal">
                      Email <span className="text-dark-charcoal/45 font-normal">(optional)</span>
                    </label>
                    <input
                      id="test-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-soft-sage/45 text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="test-note" className="text-xs font-semibold text-dark-charcoal">
                      Additional Note <span className="text-dark-charcoal/45 font-normal">(optional)</span>
                    </label>
                    <input
                      id="test-note"
                      type="text"
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      placeholder="Any brief message"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-soft-sage/45 text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-red-800">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPaying}
                  className="w-full py-4 px-6 rounded-full bg-dark-charcoal hover:bg-muted-green text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                >
                  {isPaying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Launching Cashfree ₹1 Checkout...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      <span>Pay ₹1 via Cashfree &amp; Confirm on WhatsApp</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between text-[11px] text-dark-charcoal/65 pt-1">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-muted-green" />
                    256-bit Encrypted Cashfree PG
                  </span>
                  <Link href="/" className="hover:text-dark-charcoal inline-flex items-center gap-1">
                    <ArrowLeft className="w-3 h-3" />
                    Back to Home
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
