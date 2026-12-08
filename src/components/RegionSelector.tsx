"use client";

import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { useGeo } from "@/context/GeoContext";
import { CITIES_DATA } from "@/data/cities";

export default function RegionSelector({
  variant = "navbar",
}: {
  variant?: "navbar" | "footer";
}) {
  const { pricing } = useGeo();

  // Zero dropdowns anywhere on the site
  if (variant !== "footer") {
    return null;
  }

  const countryCities = CITIES_DATA.filter(
    (c) => c.countrySlug === pricing.countrySlug
  )
    .sort((a, b) => a.tier - b.tier)
    .slice(0, 10);

  if (countryCities.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-dark-charcoal/80">
        <MapPin className="w-3.5 h-3.5 text-muted-green" />
        <span>
          {pricing.flag} {pricing.countryName} Active Listening Hubs:
        </span>
      </div>
      <div className="flex flex-wrap gap-2 text-[11px]">
        {countryCities.map((city) => (
          <Link
            key={`${city.countrySlug}-${city.slug}`}
            href={`/locations/${city.countrySlug}/${city.slug}`}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border bg-white/70 border-soft-sage/40 text-dark-charcoal/75 hover:bg-white hover:border-muted-green hover:text-dark-charcoal transition-all"
          >
            <span>{city.name}</span>
            <span className="text-[10px] text-dark-charcoal/45">
              ({city.stateOrRegion})
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
