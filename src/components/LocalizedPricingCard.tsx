"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { useGeo } from "@/context/GeoContext";
import { buildDirectWhatsAppUrl } from "@/lib/constants";

export type PricingVariant =
  | "pathway"
  | "membership"
  | "tic23-test"
  | "loneliness-assessment"
  | "discovery-experience"
  | "workshops"
  | "children"
  | "full";

export function getPricingVariantForSlug(slug: string): PricingVariant {
  switch (slug) {
    case "innerva":
    case "kinora":
    case "nextora":
      return "pathway";
    case "the-growth-circle":
      return "membership";
    case "tic23-self-discovery-test":
      return "tic23-test";
    case "loneliness-and-connection-assessment":
      return "loneliness-assessment";
    case "the-discovery-experience":
      return "discovery-experience";
    case "special-themed-workshops":
      return "workshops";
    default:
      return "full";
  }
}

export default function LocalizedPricingCard({
  variant,
  slug,
  title,
}: {
  variant?: PricingVariant;
  slug?: string;
  title?: string;
}) {
  const { pricing } = useGeo();
  const resolvedVariant: PricingVariant = variant ?? (slug ? getPricingVariantForSlug(slug) : "full");

  if (resolvedVariant === "children") {
    return (
      <div className="rounded-3xl bg-gradient-to-br from-[#FFF9F3] via-[#FFF3E6] to-[#FEEAD3] border-2 border-amber-300/85 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-300/50 pb-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-600 text-white text-[11px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              <span>{pricing.flag} {pricing.countryName} Children &amp; Youth Pricing ({pricing.currency})</span>
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2A180E]">
              S.C.O.U.T Programme Investment
            </h3>
          </div>
          <span className="text-xs font-medium text-[#4E3424]/75">
            Parent orientation &amp; safeguarding included
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white/95 border border-amber-200 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Group Interaction · 8 Weeks
            </div>
            <div className="text-3xl font-serif font-bold text-[#2A180E]">
              {pricing.programmes.group8Weeks.child}
            </div>
            <p className="text-xs text-[#4E3424]/80">
              Small supportive peer cohort for shy, introverted, single, and specially-abled children.
            </p>
          </div>

          <div className="rounded-2xl bg-white/95 border-2 border-amber-500 p-5 space-y-2 shadow-xs">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Private 1-to-1 · 8 Weeks
            </div>
            <div className="text-3xl font-serif font-bold text-[#B45309]">
              {pricing.programmes.private8Weeks.child}
            </div>
            <p className="text-xs text-[#4E3424]/80">
              Dedicated personal mentor pacing tailored to your child&apos;s comfort and voice.
            </p>
          </div>

          <div className="rounded-2xl bg-white/95 border border-amber-200 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Complete Journey · 16–24 Weeks
            </div>
            <div className="text-3xl font-serif font-bold text-[#2A180E]">
              {pricing.programmes.completeJourney.child}
            </div>
            <p className="text-xs text-[#4E3424]/80">
              Full structured transformation with parent progress reviews and completion report.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (resolvedVariant === "pathway") {
    return (
      <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-soft-sage/25 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal mb-2">
              <span>{pricing.flag}</span>
              <span>{pricing.countryName} Pricing ({pricing.currency})</span>
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal">
              {title ? `${title} Programme Pricing` : "Programme Format Pricing"}
            </h3>
          </div>
          <a
            href={buildDirectWhatsAppUrl(`Hello, I would like to enrol in ${title || "this programme"} (${pricing.countryName} pricing).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark-charcoal hover:bg-black text-white text-xs font-semibold transition-colors shrink-0"
          >
            <span>Enquire on WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-soft-sage/35 text-dark-charcoal/65">
                <th className="py-2.5 pr-4 font-semibold">Format</th>
                <th className="py-2.5 px-3 font-semibold text-center">Teenagers</th>
                <th className="py-2.5 px-3 font-semibold text-center">Adults</th>
                <th className="py-2.5 pl-3 font-semibold text-center">Children</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-soft-sage/20">
              <tr>
                <td className="py-3 pr-4">
                  <div className="font-semibold text-dark-charcoal">Group Interaction</div>
                  <div className="text-[11px] text-dark-charcoal/60">8 Weeks</div>
                </td>
                <td className="py-3 px-3 text-center font-bold">{pricing.programmes.group8Weeks.teen}</td>
                <td className="py-3 px-3 text-center font-bold">{pricing.programmes.group8Weeks.adult}</td>
                <td className="py-3 pl-3 text-center font-bold">{pricing.programmes.group8Weeks.child}</td>
              </tr>
              <tr>
                <td className="py-3 pr-4">
                  <div className="font-semibold text-dark-charcoal">Private 1-to-1</div>
                  <div className="text-[11px] text-dark-charcoal/60">8 Weeks</div>
                </td>
                <td className="py-3 px-3 text-center font-bold">{pricing.programmes.private8Weeks.teen}</td>
                <td className="py-3 px-3 text-center font-bold">{pricing.programmes.private8Weeks.adult}</td>
                <td className="py-3 pl-3 text-center font-bold">{pricing.programmes.private8Weeks.child}</td>
              </tr>
              <tr>
                <td className="py-3 pr-4">
                  <div className="font-semibold text-dark-charcoal">Complete Journey</div>
                  <div className="text-[11px] text-dark-charcoal/60">16–24 Weeks · Progress reviews &amp; report</div>
                </td>
                <td className="py-3 px-3 text-center font-bold text-muted-green">{pricing.programmes.completeJourney.teen}</td>
                <td className="py-3 px-3 text-center font-bold text-muted-green">{pricing.programmes.completeJourney.adult}</td>
                <td className="py-3 pl-3 text-center font-bold text-muted-green">{pricing.programmes.completeJourney.child}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (resolvedVariant === "membership") {
    return (
      <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal">
            <span>{pricing.flag}</span>
            <span>{pricing.countryName} Monthly Membership ({pricing.currency})</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal">
            The Growth Circle Membership Plans
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-warm-white border border-soft-sage/40 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-dark-charcoal/70">Basic</div>
            <div className="text-3xl font-serif font-bold text-dark-charcoal">
              {pricing.membership.basic}<span className="text-xs font-normal text-dark-charcoal/60">/month</span>
            </div>
            <p className="text-xs text-dark-charcoal/75">Community access, selected resources, and monthly group activities.</p>
          </div>

          <div className="rounded-2xl bg-white border-2 border-muted-green p-5 space-y-2 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-green">Plus</span>
              <span className="px-2 py-0.5 rounded-full bg-muted-green text-white text-[10px] font-bold uppercase">
                Main Offering
              </span>
            </div>
            <div className="text-3xl font-serif font-bold text-muted-green">
              {pricing.membership.plus}<span className="text-xs font-normal text-dark-charcoal/60">/month</span>
            </div>
            <p className="text-xs text-dark-charcoal/80">Community access, facilitated group sessions, and guided exercises.</p>
          </div>

          <div className="rounded-2xl bg-warm-white border border-soft-sage/40 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-dark-charcoal/70">Premium</div>
            <div className="text-3xl font-serif font-bold text-dark-charcoal">
              {pricing.membership.premium}<span className="text-xs font-normal text-dark-charcoal/60">/month</span>
            </div>
            <p className="text-xs text-dark-charcoal/75">Plus benefits, additional facilitated activities, and individual progress reviews.</p>
          </div>
        </div>
      </div>
    );
  }

  if (resolvedVariant === "workshops") {
    return (
      <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal">
            <span>{pricing.flag}</span>
            <span>{pricing.countryName} Workshop Pricing ({pricing.currency})</span>
          </span>
          <h3 className="text-xl font-serif font-bold text-dark-charcoal">
            Single Workshop &amp; 3-Workshop Bundle
          </h3>
          <p className="text-xs sm:text-sm text-dark-charcoal/75">
            Join The Art of Listening, Speak Without Fear, or Anger Misunderstood individually or as a 3-workshop bundle.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="text-center px-4 py-3 rounded-2xl bg-warm-white border border-soft-sage/40">
            <div className="text-[11px] text-dark-charcoal/65 font-semibold">Single Workshop</div>
            <div className="text-2xl font-serif font-bold text-dark-charcoal">{pricing.entry.singleWorkshop}</div>
          </div>
          <div className="text-center px-4 py-3 rounded-2xl bg-soft-sage/20 border-2 border-muted-green/50">
            <div className="text-[11px] text-muted-green font-bold">Any 3 Bundle</div>
            <div className="text-2xl font-serif font-bold text-muted-green">{pricing.entry.threeWorkshopBundle}</div>
          </div>
        </div>
      </div>
    );
  }

  if (
    resolvedVariant === "tic23-test" ||
    resolvedVariant === "loneliness-assessment" ||
    resolvedVariant === "discovery-experience"
  ) {
    const price =
      resolvedVariant === "tic23-test"
        ? pricing.entry.tic23Test
        : resolvedVariant === "loneliness-assessment"
        ? pricing.entry.lonelinessAssessment
        : pricing.entry.discoveryExperience;

    const label =
      resolvedVariant === "tic23-test"
        ? "TIC23 Self-Discovery Test"
        : resolvedVariant === "loneliness-assessment"
        ? "Loneliness & Connection Assessment"
        : "The Discovery Experience";

    return (
      <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal">
            <span>{pricing.flag}</span>
            <span>{pricing.countryName} Entry Fee ({pricing.currency})</span>
          </span>
          <h3 className="text-xl font-serif font-bold text-dark-charcoal">{label}</h3>
          <p className="text-xs text-dark-charcoal/75">
            One-time accessible entry · No subscription or insurance paperwork required.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="text-3xl font-serif font-bold text-muted-green">{price}</div>
          <a
            href={buildDirectWhatsAppUrl(`Hello, I would like to book the ${label} (${price} - ${pricing.countryName}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-dark-charcoal hover:bg-black text-white text-xs font-semibold transition-colors"
          >
            <span>Book Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  // "full" overview
  return (
    <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-soft-sage/25 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal mb-2">
            <span>{pricing.flag}</span>
            <span>{pricing.countryName} Complete Pricing ({pricing.currency})</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal">
            Global Programme Pricing for {pricing.countryName}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        <div className="p-3.5 rounded-2xl bg-warm-white border border-soft-sage/35 space-y-1">
          <div className="text-dark-charcoal/65 font-semibold">TIC23 Self-Discovery Test</div>
          <div className="text-xl font-serif font-bold text-dark-charcoal">{pricing.entry.tic23Test}</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-warm-white border border-soft-sage/35 space-y-1">
          <div className="text-dark-charcoal/65 font-semibold">Loneliness Assessment</div>
          <div className="text-xl font-serif font-bold text-dark-charcoal">{pricing.entry.lonelinessAssessment}</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-warm-white border border-soft-sage/35 space-y-1">
          <div className="text-dark-charcoal/65 font-semibold">Discovery Experience</div>
          <div className="text-xl font-serif font-bold text-dark-charcoal">{pricing.entry.discoveryExperience}</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-warm-white border border-soft-sage/35 space-y-1">
          <div className="text-dark-charcoal/65 font-semibold">Single Workshop</div>
          <div className="text-xl font-serif font-bold text-dark-charcoal">{pricing.entry.singleWorkshop}</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-soft-sage/20 border border-muted-green/40 space-y-1">
          <div className="text-muted-green font-bold">Any 3 Workshops Bundle</div>
          <div className="text-xl font-serif font-bold text-muted-green">{pricing.entry.threeWorkshopBundle}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-dark-charcoal/80 pt-2 border-t border-soft-sage/20">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-muted-green" />
          <span>8-Week Group: <strong>{pricing.programmes.group8Weeks.teen} – {pricing.programmes.group8Weeks.adult}</strong></span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-muted-green" />
          <span>Private 1-to-1: <strong>{pricing.programmes.private8Weeks.teen} – {pricing.programmes.private8Weeks.adult}</strong></span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-muted-green" />
          <span>Complete Journey: <strong>{pricing.programmes.completeJourney.teen} – {pricing.programmes.completeJourney.adult}</strong></span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-muted-green" />
          <span>Growth Circle: <strong>{pricing.membership.basic}–{pricing.membership.premium}/mo</strong></span>
        </span>
      </div>
    </div>
  );
}
