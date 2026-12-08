"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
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

export function GeoProvider({ children }: { children: React.ReactNode }) {
  const [countryCode, setCountryCode] = useState<string>("US");
  const [regionCode, setRegionCode] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    // 1. Check URL query parameter (?country=US / ?country=IN) for verification/preview
    const params = new URLSearchParams(window.location.search);
    const queryCountry = params.get("country");
    if (queryCountry && /^[a-zA-Z]{2}$/.test(queryCountry)) {
      setCountryCode(queryCountry.toUpperCase());
      setIsReady(true);
      return;
    }

    // 2. Synchronous timezone detection for instant, flicker-free local rendering
    const tzCountry = detectIsoCountryFromTimezone();
    setCountryCode(tzCountry);

    // 3. Verify with Vercel/Edge IP geolocation endpoint
    fetch("/api/geo", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.countryCode && typeof data.countryCode === "string") {
          setCountryCode(data.countryCode.toUpperCase());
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
