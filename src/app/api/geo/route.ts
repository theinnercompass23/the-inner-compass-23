import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  // 1. Optional query override for testing (e.g. ?country=US or ?country=IN)
  const queryCountry = req.nextUrl.searchParams.get("country");
  if (queryCountry && /^[a-zA-Z]{2}$/.test(queryCountry)) {
    return NextResponse.json(
      {
        countryCode: queryCountry.toUpperCase(),
        regionCode: null,
        city: null,
        source: "query",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  // 2. Check Vercel / Cloudflare verified edge geolocation headers
  const vercelCountry = req.headers.get("x-vercel-ip-country");
  const cfCountry = req.headers.get("cf-ipcountry");
  const headerCountry = vercelCountry || (cfCountry && cfCountry !== "XX" ? cfCountry : null);

  if (headerCountry && /^[a-zA-Z]{2}$/.test(headerCountry)) {
    return NextResponse.json(
      {
        countryCode: headerCountry.toUpperCase(),
        regionCode: req.headers.get("x-vercel-ip-country-region") || null,
        city: req.headers.get("x-vercel-ip-city")
          ? decodeURIComponent(req.headers.get("x-vercel-ip-city") as string)
          : null,
        source: "edge-header",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  // 3. Fallback: IP lookup via freeipapi.com if client IP is public
  const forwardedFor = req.headers.get("x-forwarded-for");
  const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : null;

  if (
    clientIp &&
    !clientIp.startsWith("127.") &&
    !clientIp.startsWith("192.168.") &&
    !clientIp.startsWith("10.") &&
    clientIp !== "::1"
  ) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(`https://freeipapi.com/api/json/${encodeURIComponent(clientIp)}`, {
        signal: controller.signal,
        cache: "no-store",
      });
      clearTimeout(timeout);

      if (res.ok) {
        const data = await res.json();
        if (data?.countryCode && /^[a-zA-Z]{2}$/.test(data.countryCode)) {
          return NextResponse.json(
            {
              countryCode: data.countryCode.toUpperCase(),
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
