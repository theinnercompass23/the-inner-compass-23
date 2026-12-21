import { NextResponse } from "next/server";

const CASHFREE_API_VERSION = "2023-08-01";

function getCashfreeBaseUrl() {
  return process.env.CASHFREE_ENV === "sandbox"
    ? "https://sandbox.cashfree.com/pg"
    : "https://api.cashfree.com/pg";
}

function normalizeCashfreePhone(rawPhone: string, rawCountryCode?: string): string {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  const codeDigits = String(rawCountryCode || "+91").replace(/\D/g, "");

  // Cashfree accepts 10-digit Indian numbers cleanly, or full E.164 digits without '+'
  if (codeDigits === "91" || (!codeDigits && digits.length >= 10)) {
    if (digits.length === 12 && digits.startsWith("91")) {
      return digits.slice(2);
    }
    if (digits.length > 10) {
      return digits.slice(-10);
    }
    return digits;
  }

  const combined = digits.startsWith(codeDigits) ? digits : `${codeDigits}${digits}`;
  return combined.slice(0, 15);
}

interface CashfreeOrderPayload {
  order_id: string;
  order_amount: number;
  order_currency: string;
  customer_details: {
    customer_id: string;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
  };
  order_meta: {
    return_url: string;
  };
  order_note: string;
}

async function postCashfreeOrder(
  baseUrl: string,
  appId: string,
  secretKey: string,
  payload: CashfreeOrderPayload
) {
  const res = await fetch(`${baseUrl}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-version": CASHFREE_API_VERSION,
      "x-client-id": appId,
      "x-client-secret": secretKey,
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export async function POST(request: Request) {
  try {
    const appId = process.env.CASHFREE_APP_ID?.trim();
    const secretKey = process.env.CASHFREE_SECRET_KEY?.trim();

    if (!appId || !secretKey) {
      return NextResponse.json(
        {
          error:
            "Cashfree credentials are not configured on this server. Set CASHFREE_APP_ID and CASHFREE_SECRET_KEY.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    const countryCode = String(body.countryCode || "+91").trim();
    const emailRaw = String(body.email || "").trim();
    const planLabel = String(body.planLabel || "Emotional Support Session").trim();
    const categories = Array.isArray(body.categories)
      ? body.categories.map((c: unknown) => String(c)).filter(Boolean)
      : [];
    const requestedAmount = Number(body.amount);
    const requestedCurrency = String(body.currency || "INR").toUpperCase();
    const fallbackInrAmount = Number(body.inrAmount);
    const isTest = Boolean(body.isTest);

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizeCashfreePhone(phone, countryCode);
    if (normalizedPhone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid WhatsApp mobile number." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const safeEmail = emailRegex.test(emailRaw)
      ? emailRaw
      : `guest.${normalizedPhone}@theinnercompass23.com`;

    const orderAmount = isTest
      ? 1
      : Number.isFinite(requestedAmount) && requestedAmount >= 1
      ? Math.round(requestedAmount * 100) / 100
      : 0;

    if (orderAmount < 1) {
      return NextResponse.json(
        { error: "Please select a valid programme or amount." },
        { status: 400 }
      );
    }

    const origin =
      request.headers.get("origin") ||
      (process.env.NEXT_PUBLIC_SITE_URL || "https://www.theinnercompass23.com");
    const cleanOrigin = origin.replace(/\/$/, "");

    const orderId = `TIC23_${Date.now()}_${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const customerId = `CUST_${normalizedPhone}_${Date.now().toString().slice(-5)}`;
    const issueSummary = categories.length ? categories.join(", ") : "Support Session";
    const orderNote = `${planLabel} | ${issueSummary}`.slice(0, 240);

    const payload: CashfreeOrderPayload = {
      order_id: orderId,
      order_amount: orderAmount,
      order_currency: isTest ? "INR" : requestedCurrency,
      customer_details: {
        customer_id: customerId,
        customer_name: fullName.slice(0, 95),
        customer_email: safeEmail,
        customer_phone: normalizedPhone,
      },
      order_meta: {
        return_url: `${cleanOrigin}/payment-status?order_id={order_id}`,
      },
      order_note: orderNote,
    };

    const baseUrl = getCashfreeBaseUrl();
    let result = await postCashfreeOrder(baseUrl, appId, secretKey, payload);

    // If merchant account is INR-only and visitor came from USD/GBP/EUR/etc., automatically fall back to INR equivalent
    if (
      !result.ok &&
      payload.order_currency !== "INR" &&
      Number.isFinite(fallbackInrAmount) &&
      fallbackInrAmount >= 1
    ) {
      const msg = String(result.data?.message || "").toLowerCase();
      if (msg.includes("currency") || result.status === 400) {
        result = await postCashfreeOrder(baseUrl, appId, secretKey, {
          ...payload,
          order_id: `${orderId}_INR`,
          order_amount: Math.round(fallbackInrAmount * 100) / 100,
          order_currency: "INR",
        });
      }
    }

    if (!result.ok || !result.data?.payment_session_id) {
      return NextResponse.json(
        {
          error:
            result.data?.message ||
            "Unable to initialize Cashfree payment right now. Please try again.",
          code: result.data?.code,
        },
        { status: result.status >= 400 ? result.status : 502 }
      );
    }

    return NextResponse.json(
      {
        order_id: result.data.order_id,
        cf_order_id: result.data.cf_order_id,
        payment_session_id: result.data.payment_session_id,
        order_amount: result.data.order_amount,
        order_currency: result.data.order_currency,
        order_status: result.data.order_status,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create Cashfree order.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
