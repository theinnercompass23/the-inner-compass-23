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

const STORAGE_ACTIVE_COUNTRY = "tic23_active_country";
const STORAGE_LAST_IP_COUNTRY = "tic23_last_ip_country";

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
  const [explicitCountryCode, setExplicitCountryCode] = useState<string | null>(null);
  const [regionCode, setRegionCode] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);

  // Persist explicit country navigation within current tab session so clicking Home/Locations/Articles
  // after visiting /countries/singapore keeps Singapore's S$ pricing and Singapore cities active.
  useEffect(() => {
    if (!pathCountry) return;
    setExplicitCountryCode(pathCountry);
    try {
      sessionStorage.setItem(STORAGE_ACTIVE_COUNTRY, pathCountry);
      sessionStorage.removeItem("tic23_preview_country");
    } catch {
      // ignore storage errors
    }
  }, [pathCountry]);

  useEffect(() => {
    let active = true;

    // 1. Check URL query parameter (?country=SG / ?country=singapore / ?country=auto)
    const params = new URLSearchParams(window.location.search);
    const rawQueryCountry = params.get("country");

    if (rawQueryCountry?.trim().toLowerCase() === "auto") {
      try {
        sessionStorage.removeItem(STORAGE_ACTIVE_COUNTRY);
        sessionStorage.removeItem("tic23_preview_country");
      } catch {
        // ignore
      }
      setExplicitCountryCode(null);
    } else if (rawQueryCountry) {
      const normalizedQuery = normalizeCountryInput(rawQueryCountry);
      if (normalizedQuery) {
        try {
          sessionStorage.setItem(STORAGE_ACTIVE_COUNTRY, normalizedQuery);
          sessionStorage.removeItem("tic23_preview_country");
        } catch {
          // ignore
        }
        setExplicitCountryCode(normalizedQuery);
        setDetectedCountryCode(normalizedQuery);
        setIsReady(true);
        return;
      }
    }

    // 2. Restore any explicit country visited earlier in this tab session
    try {
      const savedActive = normalizeCountryInput(
        sessionStorage.getItem(STORAGE_ACTIVE_COUNTRY) ||
          sessionStorage.getItem("tic23_preview_country")
      );
      if (savedActive) {
        setExplicitCountryCode(savedActive);
      }
    } catch {
      // ignore
    }

    // 3. Synchronous timezone detection as initial fallback until IP geolocation resolves
    const tzCountry = detectIsoCountryFromTimezone();
    setDetectedCountryCode(tzCountry);

    // 4. Always verify real visitor IP with Vercel/Edge geolocation endpoint (so VPN switches work immediately)
    fetch("/api/geo", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const ipCountry = normalizeCountryInput(data.countryCode);
        if (ipCountry) {
          setDetectedCountryCode(ipCountry);

          // If the visitor's actual IP country changed (e.g. switched VPN from IN -> SG),
          // clear any old session override unless currently on a country-specific URL.
          try {
            const prevIpCountry = sessionStorage.getItem(STORAGE_LAST_IP_COUNTRY);
            sessionStorage.setItem(STORAGE_LAST_IP_COUNTRY, ipCountry);
            if (prevIpCountry && prevIpCountry !== ipCountry && !inferCountryFromPath(window.location.pathname)) {
              sessionStorage.removeItem(STORAGE_ACTIVE_COUNTRY);
              sessionStorage.removeItem("tic23_preview_country");
              setExplicitCountryCode(null);
            }
          } catch {
            // ignore
          }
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

  const countryCode = pathCountry || explicitCountryCode || detectedCountryCode;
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
