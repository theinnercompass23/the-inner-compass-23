"use client";

import { load, type Cashfree } from "@cashfreepayments/cashfree-js";
import { WHATSAPP_NUMBER } from "@/lib/constants";

let cashfreePromise: Promise<Cashfree> | null = null;

/**
 * Preloads the Cashfree Checkout SDK v3 once and caches it so opening checkout
 * happens in milliseconds without network wait on button click.
 */
export function preloadCashfree(): Promise<Cashfree> {
  if (!cashfreePromise) {
    cashfreePromise = load({ mode: "production" }).catch((err: unknown) => {
      cashfreePromise = null;
      throw err;
    });
  }
  return cashfreePromise;
}

export interface PendingOrderContext {
  orderId: string;
  fullName: string;
  phone: string;
  countryCode: string;
  email: string;
  categories: string[];
  planId: string;
  planLabel: string;
  amount: number;
  currency: string;
  inrAmount: number;
  additionalMessage?: string;
  isTest?: boolean;
  isChildRequest?: boolean;
  guardianName?: string;
  age?: number;
  createdAt: string;
}

const STORAGE_PREFIX = "tic23_cf_order_";

export function savePendingOrderContext(ctx: PendingOrderContext) {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(ctx);
  try {
    sessionStorage.setItem(`${STORAGE_PREFIX}${ctx.orderId}`, serialized);
    localStorage.setItem(`${STORAGE_PREFIX}${ctx.orderId}`, serialized);
    localStorage.setItem("tic23_cf_latest_order", serialized);
  } catch {
    // Ignore storage quota errors in private mode
  }
}

export function getPendingOrderContext(orderId: string): PendingOrderContext | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      sessionStorage.getItem(`${STORAGE_PREFIX}${orderId}`) ||
      localStorage.getItem(`${STORAGE_PREFIX}${orderId}`) ||
      localStorage.getItem("tic23_cf_latest_order");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingOrderContext;
    if (parsed.orderId === orderId) return parsed;
    return parsed;
  } catch {
    return null;
  }
}

export function buildPaymentWhatsAppUrl(params: {
  fullName: string;
  phone: string;
  countryCode?: string;
  email?: string;
  categories?: string[];
  planLabel: string;
  amount: number | string;
  currency?: string;
  orderId: string;
  cfPaymentId?: string | null;
  isPaid?: boolean;
  isTest?: boolean;
  isChildRequest?: boolean;
  guardianName?: string;
  age?: number;
  additionalMessage?: string;
}): string {
  const fullPhone = `${params.countryCode || "+91"} ${params.phone}`.trim();
  const currSymbol = params.currency === "INR" || !params.currency ? "₹" : `${params.currency} `;
  const statusText = params.isPaid ? "PAID" : "SUBMITTED";
  const issueList =
    params.categories && params.categories.length > 0
      ? params.categories.join(", ")
      : "Emotional Support";

  const lines: string[] = [
    params.isTest
      ? "Hello The Inner Compass 23 Team, maine ₹1 ka test payment Cashfree se kar diya hai!"
      : "Hello The Inner Compass 23 Team, maine payment Cashfree se complete kar diya hai!",
    "",
    `Payment Status: ${statusText}`,
    `Order ID: ${params.orderId}`,
    ...(params.cfPaymentId ? [`Transaction ID: ${params.cfPaymentId}`] : []),
    `Selected Plan: ${params.planLabel}`,
    `Amount Paid: ${currSymbol}${params.amount}`,
    "",
    ...(params.isChildRequest
      ? [
          `Parent/Guardian Name: ${params.guardianName || params.fullName}`,
          `Child Reference: ${params.fullName}`,
          ...(params.age ? [`Child Age: ${params.age} years`] : []),
        ]
      : [
          `Name: ${params.fullName}`,
          ...(params.age ? [`Age: ${params.age}`] : []),
        ]),
    `WhatsApp Number: ${fullPhone}`,
    ...(params.email ? [`Email: ${params.email}`] : []),
    `Issue / Concern: ${issueList}`,
    ...(params.additionalMessage?.trim()
      ? [`Message: ${params.additionalMessage.trim()}`]
      : []),
    "",
    "Maine payment kar diya hai. Please connect with me for my session.",
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function launchWhatsAppUrl(url: string) {
  if (typeof window === "undefined") return;
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (isMobile) {
    window.location.href = url;
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

export interface FastPaymentRequest {
  fullName: string;
  phone: string;
  countryCode?: string;
  email?: string;
  categories: string[];
  planId: string;
  planLabel: string;
  amount: number;
  currency: string;
  inrAmount: number;
  additionalMessage?: string;
  isTest?: boolean;
  isChildRequest?: boolean;
  guardianName?: string;
  age?: number;
}

export interface FastPaymentOutcome {
  status: "PAID" | "REDIRECTED" | "CLOSED" | "FAILED";
  orderId: string;
  amount: number;
  currency: string;
  cfPaymentId?: string | null;
  whatsappUrl: string;
  error?: string;
}

export async function startFastCashfreePayment(
  req: FastPaymentRequest
): Promise<FastPaymentOutcome> {
  // Warm SDK while backend creates Cashfree order in parallel
  const [sdk, orderRes] = await Promise.all([
    preloadCashfree(),
    fetch("/api/cashfree/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    }),
  ]);

  const orderData = await orderRes.json().catch(() => ({}));
  if (!orderRes.ok || !orderData?.payment_session_id || !orderData?.order_id) {
    throw new Error(orderData?.error || "Could not create Cashfree payment order.");
  }

  const orderId = String(orderData.order_id);
  const actualAmount = Number(orderData.order_amount ?? req.amount);
  const actualCurrency = String(orderData.order_currency ?? req.currency);

  savePendingOrderContext({
    orderId,
    fullName: req.fullName,
    phone: req.phone,
    countryCode: req.countryCode || "+91",
    email: req.email || "",
    categories: req.categories,
    planId: req.planId,
    planLabel: req.planLabel,
    amount: actualAmount,
    currency: actualCurrency,
    inrAmount: req.inrAmount,
    additionalMessage: req.additionalMessage,
    isTest: req.isTest,
    isChildRequest: req.isChildRequest,
    guardianName: req.guardianName,
    age: req.age,
    createdAt: new Date().toISOString(),
  });

  // Open Cashfree Modal Checkout immediately
  const checkoutResult = await sdk.checkout({
    paymentSessionId: orderData.payment_session_id,
    redirectTarget: "_modal",
  });

  const baseWhatsApp = buildPaymentWhatsAppUrl({
    fullName: req.fullName,
    phone: req.phone,
    countryCode: req.countryCode,
    email: req.email,
    categories: req.categories,
    planLabel: req.planLabel,
    amount: actualAmount,
    currency: actualCurrency,
    orderId,
    isPaid: false,
    isTest: req.isTest,
    isChildRequest: req.isChildRequest,
    guardianName: req.guardianName,
    age: req.age,
    additionalMessage: req.additionalMessage,
  });

  if (checkoutResult?.error) {
    return {
      status: "FAILED",
      orderId,
      amount: actualAmount,
      currency: actualCurrency,
      whatsappUrl: baseWhatsApp,
      error: checkoutResult.error.message || "Payment was cancelled or failed.",
    };
  }

  // Verify live order status from Cashfree immediately after modal completion
  const verifyRes = await fetch(
    `/api/cashfree/verify-order?order_id=${encodeURIComponent(orderId)}`,
    { cache: "no-store" }
  );
  const verifyData = await verifyRes.json().catch(() => ({}));

  if (verifyData?.isPaid) {
    const paidWhatsApp = buildPaymentWhatsAppUrl({
      fullName: req.fullName,
      phone: req.phone,
      countryCode: req.countryCode,
      email: req.email,
      categories: req.categories,
      planLabel: req.planLabel,
      amount: verifyData.order_amount ?? actualAmount,
      currency: verifyData.order_currency ?? actualCurrency,
      orderId,
      cfPaymentId: verifyData.cf_payment_id,
      isPaid: true,
      isTest: req.isTest,
      isChildRequest: req.isChildRequest,
      guardianName: req.guardianName,
      age: req.age,
      additionalMessage: req.additionalMessage,
    });

    return {
      status: "PAID",
      orderId,
      amount: Number(verifyData.order_amount ?? actualAmount),
      currency: String(verifyData.order_currency ?? actualCurrency),
      cfPaymentId: verifyData.cf_payment_id ?? null,
      whatsappUrl: paidWhatsApp,
    };
  }

  if (checkoutResult?.redirect) {
    return {
      status: "REDIRECTED",
      orderId,
      amount: actualAmount,
      currency: actualCurrency,
      whatsappUrl: baseWhatsApp,
    };
  }

  return {
    status: "CLOSED",
    orderId,
    amount: actualAmount,
    currency: actualCurrency,
    whatsappUrl: baseWhatsApp,
  };
}
