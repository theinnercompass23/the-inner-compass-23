import { NextResponse } from "next/server";

const CASHFREE_API_VERSION = "2023-08-01";

function getCashfreeBaseUrl() {
  return process.env.CASHFREE_ENV === "sandbox"
    ? "https://sandbox.cashfree.com/pg"
    : "https://api.cashfree.com/pg";
}

export async function GET(request: Request) {
  try {
    const appId = process.env.CASHFREE_APP_ID?.trim();
    const secretKey = process.env.CASHFREE_SECRET_KEY?.trim();

    if (!appId || !secretKey) {
      return NextResponse.json(
        { error: "Cashfree credentials are not configured on this server." },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get("order_id")?.trim();

    if (!orderId || !/^[a-zA-Z0-9_-]{4,64}$/.test(orderId)) {
      return NextResponse.json(
        { error: "Invalid or missing order_id." },
        { status: 400 }
      );
    }

    const baseUrl = getCashfreeBaseUrl();
    const orderRes = await fetch(`${baseUrl}/orders/${encodeURIComponent(orderId)}`, {
      method: "GET",
      headers: {
        "x-api-version": CASHFREE_API_VERSION,
        "x-client-id": appId,
        "x-client-secret": secretKey,
      },
      cache: "no-store",
    });

    const orderData = await orderRes.json().catch(() => ({}));
    if (!orderRes.ok) {
      return NextResponse.json(
        { error: orderData?.message || "Order not found." },
        { status: orderRes.status }
      );
    }

    let cfPaymentId: string | null = null;
    let paymentMethod: string | null = null;
    if (orderData.order_status === "PAID") {
      try {
        const payRes = await fetch(
          `${baseUrl}/orders/${encodeURIComponent(orderId)}/payments`,
          {
            method: "GET",
            headers: {
              "x-api-version": CASHFREE_API_VERSION,
              "x-client-id": appId,
              "x-client-secret": secretKey,
            },
            cache: "no-store",
          }
        );
        if (payRes.ok) {
          const payments = await payRes.json();
          if (Array.isArray(payments)) {
            const successPay =
              payments.find((p) => p.payment_status === "SUCCESS") || payments[0];
            if (successPay) {
              cfPaymentId = successPay.cf_payment_id ? String(successPay.cf_payment_id) : null;
              paymentMethod = successPay.payment_group || null;
            }
          }
        }
      } catch {
        // Non-blocking: order_status === PAID is sufficient
      }
    }

    return NextResponse.json(
      {
        order_id: orderData.order_id,
        cf_order_id: orderData.cf_order_id,
        order_status: orderData.order_status,
        isPaid: orderData.order_status === "PAID",
        order_amount: orderData.order_amount,
        order_currency: orderData.order_currency,
        customer_details: orderData.customer_details,
        order_note: orderData.order_note,
        cf_payment_id: cfPaymentId,
        payment_method: paymentMethod,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to verify Cashfree order.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
