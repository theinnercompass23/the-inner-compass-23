import { NextRequest, NextResponse } from "next/server";
import { normalizeCountryInput } from "@/data/pricing";

export async function GET(req: NextRequest) {
  // 1. Optional query override for testing (e.g. ?country=SG or ?country=singapore)
  const rawQueryCountry = req.nextUrl.searchParams.get("country");
  const normalizedQuery = normalizeCountryInput(rawQueryCountry);
  if (normalizedQuery) {
    return NextResponse.json(
      {
        countryCode: normalizedQuery,
        regionCode: null,
        city: null,
        source: "query",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  // 2. Check Vercel / Cloudflare verified edge geolocation headers
  const vercelCountry = normalizeCountryInput(req.headers.get("x-vercel-ip-country"));
  const cfRaw = req.headers.get("cf-ipcountry");
  const cfCountry = cfRaw && cfRaw !== "XX" ? normalizeCountryInput(cfRaw) : null;
  const headerCountry = vercelCountry || cfCountry;

  if (headerCountry) {
    return NextResponse.json(
      {
        countryCode: headerCountry,
        regionCode: req.headers.get("x-vercel-ip-country-region") || null,
        city: req.headers.get("x-vercel-ip-city")
          ? decodeURIComponent(req.headers.get("x-vercel-ip-city") as string)
          : null,
        source: "edge-header",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  // 3. Fallback: IP lookup via freeipapi.com
  // For public client IPs, query that IP; for localhost/private dev IPs, query outbound/VPN IP directly.
  const forwardedFor = req.headers.get("x-forwarded-for");
  const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : null;
  const isLocalOrPrivate =
    !clientIp ||
    clientIp.startsWith("127.") ||
    clientIp.startsWith("192.168.") ||
    clientIp.startsWith("10.") ||
    clientIp === "::1";

  const lookupUrl = isLocalOrPrivate
    ? "https://freeipapi.com/api/json"
    : `https://freeipapi.com/api/json/${encodeURIComponent(clientIp)}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2200);
    const res = await fetch(lookupUrl, {
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      const ipCountry = normalizeCountryInput(data?.countryCode);
      if (ipCountry) {
        return NextResponse.json(
          {
            countryCode: ipCountry,
            regionCode: data.regionName || null,
            city: data.cityName || null,
            source: "ip-lookup",
          },
          { headers: { "Cache-Control": "no-store" } }
        );
      }
    }
  } catch {
    // Ignore timeout or network errors
  }

  // 4. Signal client to use timezone/locale fallback
  return NextResponse.json(
    {
      countryCode: null,
      regionCode: null,
      city: null,
      source: "fallback",
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
