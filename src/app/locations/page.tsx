"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Globe,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Clock,
  Heart,
  Search,
  CheckCircle2,
} from "lucide-react";
import { CITIES_DATA } from "@/data/cities";
import { WHATSAPP_DISPLAY, buildDirectWhatsAppUrl } from "@/lib/constants";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useGeo } from "@/context/GeoContext";

export default function LocationsPage() {
  const { pricing } = useGeo();
  const [searchQuery, setSearchQuery] = useState("");

  const countryCities = CITIES_DATA.filter(
    (city) => city.countrySlug === pricing.countrySlug
  );

  const filteredCities = countryCities.filter((city) => {
    const matchesSearch =
      city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.stateOrRegion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const tier1Cities = filteredCities.filter((c) => c.tier === 1);
  const tier2Cities = filteredCities.filter((c) => c.tier === 2);
  const otherCities = filteredCities.filter((c) => c.tier !== 1 && c.tier !== 2);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-soft-sage/25 border border-soft-sage/40 text-xs font-semibold text-muted-green shadow-xs">
          <span>{pricing.flag}</span>
          <span>{pricing.countryName} &bull; State &amp; City Directory</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-dark-charcoal">
          Available Across {pricing.countryName}
        </h1>
        <p className="text-xs sm:text-sm text-dark-charcoal/70 leading-relaxed">
          Confidential, 1-on-1 remote human listening support tailored to states, regions, and major cities across {pricing.countryName} ({pricing.timezoneLabel}).
        </p>
      </div>

      {/* Search Bar (Strictly Scoped to Visitor's Country) */}
      <div className="bg-white/80 backdrop-blur-xs p-4 sm:p-5 rounded-3xl border border-soft-sage/40 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-dark-charcoal/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search a city or state in ${pricing.countryName}...`}
            className="w-full pl-11 pr-4 py-2.5 bg-warm-white/70 text-xs sm:text-sm rounded-full border border-soft-sage/50 focus:border-muted-green focus:outline-none transition-all shadow-xs"
          />
        </div>
      </div>

      {/* Tier 1 Cities (Higher Visibility & Priority) */}
      {tier1Cities.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-soft-sage/30 pb-2">
            <h2 className="font-serif font-bold text-xl text-dark-charcoal flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span>Priority Tier 1 Metropolitan Cities</span>
              <span className="text-xs font-normal text-dark-charcoal/60">({tier1Cities.length} Cities)</span>
            </h2>
            <span className="text-[11px] font-semibold text-muted-green uppercase tracking-wider hidden sm:inline">
              Highest Service Availability
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tier1Cities.map((city) => (
              <Link
                key={`${city.countrySlug}-${city.slug}`}
                href={`/locations/${city.countrySlug}/${city.slug}`}
                className="p-6 rounded-3xl bg-white hover:bg-white backdrop-blur-xs border-2 border-soft-sage/50 hover:border-muted-green shadow-xs hover:shadow-xl transition-all group block space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-serif font-bold text-lg text-dark-charcoal group-hover:text-muted-green transition-colors">
                      {city.name}
                    </span>
                    <p className="text-[11px] text-dark-charcoal/50">
                      {city.stateOrRegion}, {city.countryName}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-white bg-emerald-600 px-2.5 py-0.5 rounded-full shadow-2xs">
                    Tier 1 Priority
                  </span>
                </div>

                <p className="text-xs text-dark-charcoal/75 line-clamp-2 leading-relaxed">
                  {city.intro}
                </p>

                <div className="pt-2 border-t border-soft-sage/20 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-dark-charcoal/60 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-green" />
                    <span className="truncate max-w-[140px]">{city.timezone.split("(")[0]}</span>
                  </span>
                  <span className="font-semibold text-muted-green flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View City Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Tier 2 Cities */}
      {tier2Cities.length > 0 && (
        <div className="space-y-4 pt-6">
          <div className="flex items-center justify-between border-b border-soft-sage/30 pb-2">
            <h2 className="font-serif font-bold text-xl text-dark-charcoal flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-muted-green/60 inline-block" />
              <span>Tier 2 Regional &amp; Growth Hubs</span>
              <span className="text-xs font-normal text-dark-charcoal/60">({tier2Cities.length} Cities)</span>
            </h2>
            <span className="text-[11px] font-semibold text-dark-charcoal/50 uppercase tracking-wider hidden sm:inline">
              100% Online via WhatsApp
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tier2Cities.map((city) => (
              <Link
                key={`${city.countrySlug}-${city.slug}`}
                href={`/locations/${city.countrySlug}/${city.slug}`}
                className="p-6 rounded-3xl bg-white/75 hover:bg-white backdrop-blur-xs border border-soft-sage/40 hover:border-muted-green shadow-xs hover:shadow-xl transition-all group block space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-serif font-bold text-lg text-dark-charcoal group-hover:text-muted-green transition-colors">
                      {city.name}
                    </span>
                    <p className="text-[11px] text-dark-charcoal/50">
                      {city.stateOrRegion}, {city.countryName}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-dark-charcoal/70 bg-soft-sage/25 px-2 py-0.5 rounded-full">
                    Tier 2
                  </span>
                </div>

                <p className="text-xs text-dark-charcoal/75 line-clamp-2 leading-relaxed">
                  {city.intro}
                </p>

                <div className="pt-2 border-t border-soft-sage/20 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-dark-charcoal/60 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-green" />
                    <span className="truncate max-w-[140px]">{city.timezone.split("(")[0]}</span>
                  </span>
                  <span className="font-semibold text-muted-green flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View City Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Other Cities (Tier 3 or unclassified if any) */}
      {otherCities.length > 0 && (
        <div className="space-y-4 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherCities.map((city) => (
              <Link
                key={`${city.countrySlug}-${city.slug}`}
                href={`/locations/${city.countrySlug}/${city.slug}`}
                className="p-6 rounded-3xl bg-white/75 hover:bg-white backdrop-blur-xs border border-soft-sage/40 hover:border-muted-green shadow-xs hover:shadow-xl transition-all group block space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-serif font-bold text-lg text-dark-charcoal group-hover:text-muted-green transition-colors">
                      {city.name}
                    </span>
                    <p className="text-[11px] text-dark-charcoal/50">
                      {city.stateOrRegion}, {city.countryName}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-muted-green bg-soft-sage/20 px-2 py-0.5 rounded-full">
                    Tier {city.tier}
                  </span>
                </div>

                <p className="text-xs text-dark-charcoal/75 line-clamp-2 leading-relaxed">
                  {city.intro}
                </p>

                <div className="pt-2 border-t border-soft-sage/20 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-dark-charcoal/60 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-green" />
                    <span className="truncate max-w-[140px]">{city.timezone.split("(")[0]}</span>
                  </span>
                  <span className="font-semibold text-muted-green flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View City</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {filteredCities.length === 0 && (
        <div className="text-center py-12 p-8 rounded-3xl bg-white/70 border border-soft-sage/40 space-y-3">
          <p className="text-sm font-semibold text-dark-charcoal">
            No cities found matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="text-xs text-dark-charcoal/70">
            Our listening team provides online support across all states and regions of {pricing.countryName}. You can connect with us directly on WhatsApp.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-full bg-dark-charcoal text-white text-xs font-semibold cursor-pointer"
          >
            Reset Search
          </button>
        </div>
      )}

      {/* Online Delivery Guarantee */}
      <div className="p-8 rounded-3xl bg-light-beige/60 border border-soft-sage/40 space-y-4">
        <h3 className="font-serif font-bold text-lg text-dark-charcoal">
          How Our City-Level Service Works
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-dark-charcoal/75 pt-2">
          <div className="space-y-1">
            <h4 className="font-semibold text-dark-charcoal flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-muted-green" />
              <span>100% Remote Delivery</span>
            </h4>
            <p>
              We do not operate physical clinics or walk-in offices in any city. All support is delivered online via private WhatsApp messaging.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-semibold text-dark-charcoal flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-muted-green" />
              <span>Strict Privacy</span>
            </h4>
            <p>
              Your contact details are never logged in medical databases, shared with employers, or subjected to insurance audits.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-semibold text-dark-charcoal flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-muted-green" />
              <span>Non-Clinical Peer Support</span>
            </h4>
            <p>
              We provide human listening for life&apos;s personal struggles—not psychiatric prescriptions or clinical diagnoses.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
