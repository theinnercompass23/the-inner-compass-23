"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CountryPricingProfile,
  detectIsoCountryFromTimezone,
  normalizeCountryInput,
  resolveRegionPricing,
} from "@/data/pricing";

interface GeoContextValue {
  countryCode: string;
  regionCode: string | null;
  city: string | null;
  pricing: CountryPricingProfile;
  isReady: boolean;
}

const defaultPricing = resolveRegionPricing("US");

const GeoContext = createContext<GeoContextValue>({
  countryCode: "US",
  regionCode: null,
  city: null,
  pricing: defaultPricing,
  isReady: false,
});

export function inferCountryFromPath(pathname: string | null): string | null {
  if (!pathname) return null;
  if (pathname === "/us") return "US";
  if (pathname === "/uk") return "GB";
  if (pathname === "/ca") return "CA";
  if (pathname === "/au") return "AU";
  if (pathname === "/ae") return "AE";
  if (pathname === "/sg") return "SG";
  if (pathname === "/emotional-support-india") return "IN";

  const segments = pathname.split("/").filter(Boolean);
  if ((segments[0] === "countries" || segments[0] === "locations") && segments[1]) {
    return normalizeCountryInput(segments[1]);
  }
  return null;
}

export function GeoProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pathCountry = useMemo(() => inferCountryFromPath(pathname), [pathname]);

  const [detectedCountryCode, setDetectedCountryCode] = useState<string>("US");
  const [queryOverrideCode, setQueryOverrideCode] = useState<string | null>(null);
  const [regionCode, setRegionCode] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    // Clear any legacy sessionStorage overrides so returning from /countries/singapore to /
    // always reflects the visitor's real live IP / VPN location.
    try {
      sessionStorage.removeItem("tic23_active_country");
      sessionStorage.removeItem("tic23_preview_country");
    } catch {
      // ignore
    }

    // 1. Optional explicit URL query override for testing (?country=SG or ?country=IN)
    const params = new URLSearchParams(window.location.search);
    const rawQueryCountry = params.get("country");
    if (rawQueryCountry && rawQueryCountry.trim().toLowerCase() !== "auto") {
      const normalizedQuery = normalizeCountryInput(rawQueryCountry);
      if (normalizedQuery) {
        setQueryOverrideCode(normalizedQuery);
        setDetectedCountryCode(normalizedQuery);
        setIsReady(true);
        return;
      }
    } else {
      setQueryOverrideCode(null);
    }

    // 2. Synchronous timezone detection as initial fallback until IP geolocation resolves
    const tzCountry = detectIsoCountryFromTimezone();
    setDetectedCountryCode(tzCountry);

    // 3. Verify real visitor IP with Vercel/Edge geolocation endpoint
    fetch("/api/geo", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const ipCountry = normalizeCountryInput(data.countryCode);
        if (ipCountry) {
          setDetectedCountryCode(ipCountry);
        }
        if (data.regionCode) setRegionCode(data.regionCode);
        if (data.city) setCity(data.city);
      })
      .catch(() => {
        // Keep timezone-detected country on network error
      })
      .finally(() => {
        if (active) setIsReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  // Country-specific routes (/countries/singapore, /locations/singapore/..., /us, etc.)
  // lock to that route's country; all general pages (/, /locations, /articles, /contact)
  // always use the visitor's real detected IP/VPN location.
  const countryCode = pathCountry || queryOverrideCode || detectedCountryCode;
  const pricing = useMemo(() => resolveRegionPricing(countryCode), [countryCode]);

  const value = useMemo(
    () => ({
      countryCode,
      regionCode,
      city,
      pricing,
      isReady,
    }),
    [countryCode, regionCode, city, pricing, isReady]
  );

  return <GeoContext.Provider value={value}>{children}</GeoContext.Provider>;
}

export function useGeo() {
  return useContext(GeoContext);
}
