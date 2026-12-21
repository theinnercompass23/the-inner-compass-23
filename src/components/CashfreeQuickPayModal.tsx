"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  X,
  CreditCard,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Sparkles,
  Zap,
} from "lucide-react";
import { useGeo } from "@/context/GeoContext";
import { COUNTRY_PRICING_MAP, getStrikethroughPrice, SupportedRegionCode } from "@/data/pricing";
import {
  CheckoutPlanGroup,
  CheckoutPlanOption,
  getCheckoutPlans,
} from "@/data/checkoutPlans";
import {
  COUNTRY_CODES,
  SUPPORT_CATEGORIES,
  buildDirectWhatsAppUrl,
} from "@/lib/constants";
import {
  FastPaymentOutcome,
  launchWhatsAppUrl,
  preloadCashfree,
  startFastCashfreePayment,
} from "@/lib/cashfreeClient";

interface CashfreeQuickPayModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlanId?: string;
  countryOverride?: string | null;
  initialCategories?: string[];
}

const GROUP_ORDER: CheckoutPlanGroup[] = [
  "Assessments & Workshops",
  "The Growth Circle Membership",
  "Signature Programmes (8 Weeks & Complete)",
  "S.C.O.U.T (Children & Youth)",
];

const TEST_PLAN: CheckoutPlanOption = {
  id: "test-1-inr",
  label: "₹1 Live Cashfree Verification Test",
  shortLabel: "₹1 Test Payment",
  group: "Assessments & Workshops",
  description: "Instant ₹1 live gateway test with automatic WhatsApp confirmation",
  displayPrice: "₹1",
  amount: 1,
  currency: "INR",
  inrAmount: 1,
};

export function CashfreeQuickPayModal({
  isOpen,
  onClose,
  initialPlanId,
  countryOverride,
  initialCategories = [],
}: CashfreeQuickPayModalProps) {
  const { pricing: geoPricing, countryCode: detectedCountry } = useGeo();

  const activePricing = useMemo(() => {
    if (
      countryOverride &&
      Object.prototype.hasOwnProperty.call(COUNTRY_PRICING_MAP, countryOverride)
    ) {
      return COUNTRY_PRICING_MAP[countryOverride as SupportedRegionCode];
    }
    return geoPricing;
  }, [countryOverride, geoPricing]);

  const plans = useMemo(() => getCheckoutPlans(activePricing), [activePricing]);

  const defaultDialCode = useMemo(() => {
    const byRegionName = COUNTRY_CODES.find(
      (c) =>
        activePricing.countryName.toLowerCase().includes(c.country.toLowerCase()) ||
        c.country.toLowerCase().includes(activePricing.countryName.toLowerCase())
    );
    if (byRegionName) return byRegionName.code;
    const isoDial: Record<string, string> = {
      IN: "+91",
      US: "+1",
      CA: "+1",
      GB: "+44",
      AU: "+61",
      AE: "+971",
      IE: "+353",
      SG: "+65",
      DE: "+49",
      NL: "+31",
      CH: "+41",
      NZ: "+64",
    };
    return isoDial[detectedCountry] || "+91";
  }, [activePricing.countryName, detectedCountry]);

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    initialPlanId || "growth-circle-plus"
  );
  const [fullName, setFullName] = useState("");
  const [dialCode, setDialCode] = useState(defaultDialCode);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [concern, setConcern] = useState<string>(
    initialCategories[0] || SUPPORT_CATEGORIES[0].label
  );
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [outcome, setOutcome] = useState<FastPaymentOutcome | null>(null);

  // Preload Cashfree SDK immediately on mount so click-to-modal has near-zero delay
  useEffect(() => {
    preloadCashfree().catch(() => {});
  }, []);

  // Sync modal props whenever opened with a new card/plan
  useEffect(() => {
    if (isOpen) {
      preloadCashfree().catch(() => {});
      if (initialPlanId) {
        setSelectedPlanId(initialPlanId);
      }
      if (initialCategories.length > 0) {
        setConcern(initialCategories[0]);
      }
      setDialCode(defaultDialCode);
      setErrorMsg(null);
      setOutcome(null);
    }
  }, [isOpen, initialPlanId, initialCategories, defaultDialCode]);

  const selectedPlan = useMemo(() => {
    if (selectedPlanId === TEST_PLAN.id) return TEST_PLAN;
    return plans.find((p) => p.id === selectedPlanId) || plans[0];
  }, [plans, selectedPlanId]);

  if (!isOpen) return null;

  const isTest = selectedPlan.id === TEST_PLAN.id;
  const cleanDigits = phone.replace(/\D/g, "");

  const handlePaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name (minimum 2 characters).");
      return;
    }
    if (cleanDigits.length < 6 || cleanDigits.length > 15) {
      setErrorMsg("Please enter a valid WhatsApp mobile number (6–15 digits).");
      return;
    }
    if (!concern.trim()) {
      setErrorMsg("Please select what you would like support with.");
      return;
    }

    setIsPaying(true);

    try {
      // Save lead to CRM in background without delaying checkout launch
      fetch("/api/submit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          age: 26,
          countryCode: dialCode,
          phone: cleanDigits,
          email: email.trim(),
          categories: [concern],
          additionalMessage: `Cashfree Checkout Initiated: ${selectedPlan.label} (${selectedPlan.displayPrice}). ${additionalMessage.trim()}`.trim(),
          consent: true,
        }),
      }).catch(() => {});

      const result = await startFastCashfreePayment({
        fullName: fullName.trim(),
        phone: cleanDigits,
        countryCode: dialCode,
        email: email.trim(),
        categories: [concern],
        planId: selectedPlan.id,
        planLabel: selectedPlan.label,
        amount: selectedPlan.amount,
        currency: selectedPlan.currency,
        inrAmount: selectedPlan.inrAmount,
        additionalMessage: additionalMessage.trim(),
        isTest,
      });

      setOutcome(result);

      if (result.status === "PAID") {
        setTimeout(() => {
          launchWhatsAppUrl(result.whatsappUrl);
        }, 650);
      } else if (result.status === "FAILED" || result.status === "CLOSED") {
        setErrorMsg(
          result.error ||
            "Checkout was closed before completion. You can retry instantly or connect on WhatsApp."
        );
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to initiate Cashfree checkout. Please try again."
      );
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-dark-charcoal/65 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cashfree-modal-title"
    >
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-warm-white rounded-3xl border border-soft-sage/40 shadow-2xl p-5 sm:p-7 text-dark-charcoal">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close payment modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-cream-bg/80 hover:bg-soft-sage/25 flex items-center justify-center text-dark-charcoal/70 hover:text-dark-charcoal transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {outcome?.status === "PAID" ? (
          <div className="py-4 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                Payment Verified &middot; Cashfree
              </span>
              <h3 className="text-2xl font-serif font-bold text-dark-charcoal">
                Thank You, {fullName.trim()}!
              </h3>
              <p className="text-sm text-dark-charcoal/75">
                Your payment for <strong>{selectedPlan.shortLabel}</strong> has been confirmed. Redirecting to WhatsApp...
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
                <span className="text-dark-charcoal/60">Amount Paid</span>
                <span className="font-bold text-emerald-700">
                  {outcome.currency === "INR" ? "₹" : `${outcome.currency} `}
                  {outcome.amount}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-charcoal/60">Concern</span>
                <span className="font-medium text-right">{concern}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={outcome.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Confirmation on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-full border border-soft-sage/40 text-xs font-medium text-dark-charcoal/75 hover:bg-white transition-colors cursor-pointer"
              >
                Done &middot; Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePaySubmit} className="space-y-4">
            {/* Modal Header */}
            <div className="pr-8 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted-green/10 border border-muted-green/25 text-muted-green text-[11px] font-bold uppercase tracking-wider">
                <Zap className="w-3 h-3" />
                <span>Instant Cashfree Checkout &middot; {activePricing.countryName}</span>
              </div>
              <h3
                id="cashfree-modal-title"
                className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal"
              >
                Book &amp; Pay Securely
              </h3>
              <p className="text-xs text-dark-charcoal/70">
                Complete payment via UPI, Cards, or NetBanking &mdash; you&apos;ll immediately be routed to WhatsApp with your confirmed booking details.
              </p>
            </div>

            {/* Programme Selector + Live Price Pill */}
            <div className="rounded-2xl bg-white border border-soft-sage/40 p-3.5 space-y-2.5 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="cf-modal-plan"
                  className="text-xs font-semibold uppercase tracking-wider text-dark-charcoal/70"
                >
                  Selected Session / Programme
                </label>
                <div className="flex items-center gap-1.5">
                  {!isTest && (
                    <span className="text-xs text-dark-charcoal/40 line-through">
                      {getStrikethroughPrice(selectedPlan.displayPrice)}
                    </span>
                  )}
                  <span className="text-base sm:text-lg font-serif font-bold text-muted-green">
                    {selectedPlan.displayPrice}
                  </span>
                </div>
              </div>

              <select
                id="cf-modal-plan"
                value={selectedPlanId}
                onChange={(e) => setSelectedPlanId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-cream-bg/70 border border-soft-sage/45 text-xs sm:text-sm font-medium text-dark-charcoal focus:outline-none focus:ring-2 focus:ring-muted-green/40"
              >
                {GROUP_ORDER.map((group) => {
                  const items = plans.filter((p) => p.group === group);
                  if (items.length === 0) return null;
                  return (
                    <optgroup key={group} label={group}>
                      {items.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.shortLabel} &mdash; {p.displayPrice}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
                <optgroup label="Gateway Verification">
                  <option value={TEST_PLAN.id}>₹1 Live Cashfree Verification Test — ₹1</option>
                </optgroup>
              </select>

              <p className="text-[11px] text-dark-charcoal/65 leading-snug">
                {selectedPlan.description}
              </p>
            </div>

            {/* Name */}
            <div className="space-y-1">
              <label htmlFor="cf-modal-name" className="text-xs font-semibold text-dark-charcoal">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="cf-modal-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-soft-sage/45 text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
              />
            </div>

            {/* WhatsApp Number */}
            <div className="space-y-1">
              <label htmlFor="cf-modal-phone" className="text-xs font-semibold text-dark-charcoal">
                WhatsApp Mobile Number <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <select
                  aria-label="Country dialing code"
                  value={dialCode}
                  onChange={(e) => setDialCode(e.target.value)}
                  className="w-28 px-2.5 py-2.5 rounded-xl bg-white border border-soft-sage/45 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={`${c.code}-${c.country}`} value={c.code}>
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
                <input
                  id="cf-modal-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-soft-sage/45 text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                />
              </div>
            </div>

            {/* Concern & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="cf-modal-concern" className="text-xs font-semibold text-dark-charcoal">
                  Issue / Support Area <span className="text-red-500">*</span>
                </label>
                <select
                  id="cf-modal-concern"
                  value={concern}
                  onChange={(e) => setConcern(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-soft-sage/45 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                >
                  {SUPPORT_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.label}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="cf-modal-email" className="text-xs font-semibold text-dark-charcoal">
                  Email <span className="text-dark-charcoal/45 font-normal">(optional)</span>
                </label>
                <input
                  id="cf-modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-soft-sage/45 text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
                />
              </div>
            </div>

            {/* Optional Note */}
            <div className="space-y-1">
              <label htmlFor="cf-modal-note" className="text-xs font-semibold text-dark-charcoal">
                Short Note <span className="text-dark-charcoal/45 font-normal">(optional)</span>
              </label>
              <input
                id="cf-modal-note"
                type="text"
                value={additionalMessage}
                onChange={(e) => setAdditionalMessage(e.target.value)}
                placeholder="Preferred time slot or anything you want to share..."
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-soft-sage/45 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-muted-green/40"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-red-800">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Pay CTA */}
            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                disabled={isPaying}
                className="w-full py-3.5 px-6 rounded-full bg-dark-charcoal hover:bg-muted-green text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
              >
                {isPaying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Opening Cashfree Secure Checkout...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Pay {selectedPlan.displayPrice} Now &amp; Confirm on WhatsApp</span>
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-dark-charcoal/65 px-1">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-muted-green" />
                  UPI &middot; Cards &middot; NetBanking &middot; Instant Confirmation
                </span>
                <a
                  href={buildDirectWhatsAppUrl(
                    `Hello, I want to enquire about ${selectedPlan.label} (${selectedPlan.displayPrice}) before paying.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-green font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  Chat First
                </a>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
