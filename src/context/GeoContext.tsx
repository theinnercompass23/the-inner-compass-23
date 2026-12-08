"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CountryPricingProfile,
  detectIsoCountryFromTimezone,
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

function inferCountryFromPath(pathname: string | null): string | null {
  if (!pathname) return null;
  if (pathname === "/us" || pathname.startsWith("/countries/united-states") || pathname.startsWith("/locations/united-states")) return "US";
  if (pathname === "/uk" || pathname.startsWith("/countries/united-kingdom") || pathname.startsWith("/locations/united-kingdom")) return "GB";
  if (pathname === "/ca" || pathname.startsWith("/countries/canada") || pathname.startsWith("/locations/canada")) return "CA";
  if (pathname === "/au" || pathname.startsWith("/countries/australia") || pathname.startsWith("/locations/australia")) return "AU";
  if (pathname === "/ae" || pathname.startsWith("/countries/uae") || pathname.startsWith("/locations/uae")) return "AE";
  if (pathname === "/emotional-support-india" || pathname.startsWith("/countries/india") || pathname.startsWith("/locations/india")) return "IN";
  if (pathname.startsWith("/countries/germany") || pathname.startsWith("/locations/germany")) return "DE";
  if (pathname.startsWith("/countries/netherlands") || pathname.startsWith("/locations/netherlands")) return "NL";
  if (pathname.startsWith("/countries/singapore") || pathname.startsWith("/locations/singapore")) return "SG";
  if (pathname.startsWith("/countries/ireland") || pathname.startsWith("/locations/ireland")) return "IE";
  if (pathname.startsWith("/countries/new-zealand") || pathname.startsWith("/locations/new-zealand")) return "NZ";
  return null;
}

export function GeoProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [detectedCountryCode, setDetectedCountryCode] = useState<string>("US");
  const [regionCode, setRegionCode] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    // 1. Check URL query parameter (?country=US / ?country=IN / ?country=auto)
    const params = new URLSearchParams(window.location.search);
    const queryCountry = params.get("country");
    if (queryCountry?.toLowerCase() === "auto") {
      try {
        sessionStorage.removeItem("tic23_preview_country");
      } catch {
        // ignore
      }
    } else if (queryCountry && /^[a-zA-Z]{2}$/.test(queryCountry)) {
      const upper = queryCountry.toUpperCase();
      try {
        sessionStorage.setItem("tic23_preview_country", upper);
      } catch {
        // ignore
      }
      setDetectedCountryCode(upper);
      setIsReady(true);
      return;
    }

    // Check active preview override in current tab session
    try {
      const savedPreview = sessionStorage.getItem("tic23_preview_country");
      if (savedPreview && /^[A-Z]{2}$/.test(savedPreview)) {
        setDetectedCountryCode(savedPreview);
        setIsReady(true);
        return;
      }
    } catch {
      // ignore
    }

    // 2. Synchronous timezone detection for instant, flicker-free local rendering
    const tzCountry = detectIsoCountryFromTimezone();
    setDetectedCountryCode(tzCountry);

    // 3. Verify with Vercel/Edge IP geolocation endpoint
    fetch("/api/geo", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.countryCode && typeof data.countryCode === "string") {
          setDetectedCountryCode(data.countryCode.toUpperCase());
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

  const pathCountry = inferCountryFromPath(pathname);
  const countryCode = pathCountry || detectedCountryCode;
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
