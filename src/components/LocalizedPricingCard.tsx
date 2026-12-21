"use client";

import React from "react";
import { ArrowRight, CheckCircle2, CreditCard, Sparkles, Tag } from "lucide-react";
import { useGeo } from "@/context/GeoContext";
import { useLeads } from "@/context/LeadContext";
import { getStrikethroughPrice, resolveRegionPricing } from "@/data/pricing";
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

function TableDiscountPrice({
  price,
  highlight = false,
}: {
  price: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col items-center leading-tight">
      <span className="text-[11px] text-dark-charcoal/45 line-through font-normal">
        {getStrikethroughPrice(price)}
      </span>
      <span className={`font-bold ${highlight ? "text-muted-green" : "text-dark-charcoal"}`}>
        {price}
      </span>
    </div>
  );
}

export default function LocalizedPricingCard({
  variant,
  slug,
  title,
  countryOverride,
}: {
  variant?: PricingVariant;
  slug?: string;
  title?: string;
  countryOverride?: string;
}) {
  const { pricing: geoPricing } = useGeo();
  const { openQuickPay } = useLeads();
  const pricing = countryOverride ? resolveRegionPricing(countryOverride) : geoPricing;
  const resolvedVariant: PricingVariant = variant ?? (slug ? getPricingVariantForSlug(slug) : "full");

  if (resolvedVariant === "children") {
    return (
      <div className="rounded-3xl bg-gradient-to-br from-[#FFF9F3] via-[#FFF3E6] to-[#FEEAD3] border-2 border-amber-300/85 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-300/50 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-600 text-white text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>{pricing.flag} {pricing.countryName} Children &amp; Youth Pricing ({pricing.currency})</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-wider">
                <Tag className="w-3 h-3" />
                <span>Special Offer</span>
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2A180E]">
              S.C.O.U.T Programme Investment
            </h3>
          </div>
          <span className="text-xs font-medium text-[#4E3424]/75">
            Parent orientation &amp; safeguarding included
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => openQuickPay("group-8w-child", countryOverride)}
            className="text-left rounded-2xl bg-white/95 border border-amber-200 hover:border-amber-500 p-5 space-y-2 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Group Interaction &middot; 8 Weeks
            </div>
            <div>
              <div className="text-sm text-[#4E3424]/45 line-through">
                {getStrikethroughPrice(pricing.programmes.group8Weeks.child)}
              </div>
              <div className="text-3xl font-serif font-bold text-[#2A180E]">
                {pricing.programmes.group8Weeks.child}
              </div>
            </div>
            <p className="text-xs text-[#4E3424]/80">
              Small supportive peer cohort for shy, introverted, single, and specially-abled children.
            </p>
            <div className="pt-1 text-xs font-bold text-amber-700 group-hover:underline">
              Pay &amp; Book via Cashfree &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => openQuickPay("private-8w-child", countryOverride)}
            className="text-left rounded-2xl bg-white/95 border-2 border-amber-500 hover:border-amber-600 p-5 space-y-2 shadow-xs hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Private 1-to-1 &middot; 8 Weeks
            </div>
            <div>
              <div className="text-sm text-[#4E3424]/45 line-through">
                {getStrikethroughPrice(pricing.programmes.private8Weeks.child)}
              </div>
              <div className="text-3xl font-serif font-bold text-[#B45309]">
                {pricing.programmes.private8Weeks.child}
              </div>
            </div>
            <p className="text-xs text-[#4E3424]/80">
              Dedicated personal mentor pacing tailored to your child&apos;s comfort and voice.
            </p>
            <div className="pt-1 text-xs font-bold text-[#B45309] group-hover:underline">
              Pay &amp; Book via Cashfree &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => openQuickPay("complete-journey-child", countryOverride)}
            className="text-left rounded-2xl bg-white/95 border border-amber-200 hover:border-amber-500 p-5 space-y-2 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Complete Journey &middot; 16&ndash;24 Weeks
            </div>
            <div>
              <div className="text-sm text-[#4E3424]/45 line-through">
                {getStrikethroughPrice(pricing.programmes.completeJourney.child)}
              </div>
              <div className="text-3xl font-serif font-bold text-[#2A180E]">
                {pricing.programmes.completeJourney.child}
              </div>
            </div>
            <p className="text-xs text-[#4E3424]/80">
              Full structured transformation with parent progress reviews and completion report.
            </p>
            <div className="pt-1 text-xs font-bold text-amber-700 group-hover:underline">
              Pay &amp; Book via Cashfree &rarr;
            </div>
          </button>
        </div>
      </div>
    );
  }

  if (resolvedVariant === "pathway") {
    return (
      <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-soft-sage/25 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal">
                <span>{pricing.flag}</span>
                <span>{pricing.countryName} Pricing ({pricing.currency})</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                <Tag className="w-3 h-3" />
                <span>Special Offer</span>
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal">
              {title ? `${title} Programme Pricing` : "Programme Format Pricing"}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => openQuickPay("group-8w-adult", countryOverride)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark-charcoal hover:bg-muted-green text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Pay &amp; Enrol Now</span>
          </button>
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
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("group-8w-teen", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.group8Weeks.teen} />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("group-8w-adult", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.group8Weeks.adult} />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
                <td className="py-3 pl-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("group-8w-child", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.group8Weeks.child} />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4">
                  <div className="font-semibold text-dark-charcoal">Private 1-to-1</div>
                  <div className="text-[11px] text-dark-charcoal/60">8 Weeks</div>
                </td>
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("private-8w-teen", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.private8Weeks.teen} />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("private-8w-adult", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.private8Weeks.adult} />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
                <td className="py-3 pl-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("private-8w-child", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.private8Weeks.child} />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4">
                  <div className="font-semibold text-dark-charcoal">Complete Journey</div>
                  <div className="text-[11px] text-dark-charcoal/60">16&ndash;24 Weeks &middot; Progress reviews &amp; report</div>
                </td>
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("complete-journey-teen", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.completeJourney.teen} highlight />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("complete-journey-adult", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.completeJourney.adult} highlight />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
                <td className="py-3 pl-3 text-center">
                  <button
                    type="button"
                    onClick={() => openQuickPay("complete-journey-child", countryOverride)}
                    className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                  >
                    <TableDiscountPrice price={pricing.programmes.completeJourney.child} highlight />
                    <span className="block text-[9px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
                  </button>
                </td>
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
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal">
              <span>{pricing.flag}</span>
              <span>{pricing.countryName} Monthly Membership ({pricing.currency})</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
              <Tag className="w-3 h-3" />
              <span>Special Offer</span>
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal">
            The Growth Circle Membership Plans
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            type="button"
            onClick={() => openQuickPay("growth-circle-plus", countryOverride)}
            className="text-left rounded-2xl bg-white border-2 border-muted-green hover:shadow-md p-6 space-y-2.5 shadow-sm transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-green">Plus</span>
              <span className="px-2.5 py-0.5 rounded-full bg-muted-green text-white text-[10px] font-bold uppercase">
                Most Popular &middot; Main Offering
              </span>
            </div>
            <div>
              <div className="text-sm text-dark-charcoal/45 line-through">
                {getStrikethroughPrice(pricing.membership.plus)}/month
              </div>
              <div className="text-3xl font-serif font-bold text-muted-green">
                {pricing.membership.plus}
                <span className="text-xs font-normal text-dark-charcoal/60">/month</span>
              </div>
            </div>
            <p className="text-xs text-dark-charcoal/80 leading-relaxed">
              Full community access, live facilitated group sessions, guided discussions, and monthly growth challenges.
            </p>
            <div className="pt-1 text-xs font-bold text-muted-green group-hover:underline">
              Pay &amp; Join Plus via Cashfree &rarr;
            </div>
          </button>

          <button
            type="button"
            onClick={() => openQuickPay("growth-circle-premium", countryOverride)}
            className="text-left rounded-2xl bg-warm-white border border-soft-sage/45 hover:border-muted-green hover:shadow-md p-6 space-y-2.5 transition-all cursor-pointer group"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-dark-charcoal/70">Premium</div>
            <div>
              <div className="text-sm text-dark-charcoal/45 line-through">
                {getStrikethroughPrice(pricing.membership.premium)}/month
              </div>
              <div className="text-3xl font-serif font-bold text-dark-charcoal">
                {pricing.membership.premium}
                <span className="text-xs font-normal text-dark-charcoal/60">/month</span>
              </div>
            </div>
            <p className="text-xs text-dark-charcoal/75 leading-relaxed">
              Everything in Plus, additional facilitated growth activities, and dedicated individual progress reviews.
            </p>
            <div className="pt-1 text-xs font-bold text-muted-green group-hover:underline">
              Pay &amp; Join Premium via Cashfree &rarr;
            </div>
          </button>
        </div>
      </div>
    );
  }

  if (resolvedVariant === "workshops") {
    return (
      <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal">
              <span>{pricing.flag}</span>
              <span>{pricing.countryName} Workshop Pricing ({pricing.currency})</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
              <Tag className="w-3 h-3" />
              <span>Special Offer</span>
            </span>
          </div>
          <h3 className="text-xl font-serif font-bold text-dark-charcoal">
            Single Workshop &amp; 3-Workshop Bundle
          </h3>
          <p className="text-xs sm:text-sm text-dark-charcoal/75">
            Join The Art of Listening, Speak Without Fear, or Anger Misunderstood individually or as a 3-workshop bundle.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => openQuickPay("single-workshop", countryOverride)}
            className="text-center px-4 py-3 rounded-2xl bg-warm-white border border-soft-sage/40 hover:border-muted-green hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="text-[11px] text-dark-charcoal/65 font-semibold">Single Workshop</div>
            <div className="text-xs text-dark-charcoal/45 line-through">
              {getStrikethroughPrice(pricing.entry.singleWorkshop)}
            </div>
            <div className="text-2xl font-serif font-bold text-dark-charcoal">{pricing.entry.singleWorkshop}</div>
            <span className="block text-[10px] font-bold text-muted-green group-hover:underline mt-0.5">
              Pay Now &rarr;
            </span>
          </button>
          <button
            type="button"
            onClick={() => openQuickPay("three-workshop-bundle", countryOverride)}
            className="text-center px-4 py-3 rounded-2xl bg-soft-sage/20 border-2 border-muted-green/50 hover:border-muted-green hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="text-[11px] text-muted-green font-bold">Any 3 Bundle</div>
            <div className="text-xs text-dark-charcoal/45 line-through">
              {getStrikethroughPrice(pricing.entry.threeWorkshopBundle)}
            </div>
            <div className="text-2xl font-serif font-bold text-muted-green">{pricing.entry.threeWorkshopBundle}</div>
            <span className="block text-[10px] font-bold text-muted-green group-hover:underline mt-0.5">
              Pay Bundle &rarr;
            </span>
          </button>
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
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal">
              <span>{pricing.flag}</span>
              <span>{pricing.countryName} Entry Fee ({pricing.currency})</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
              <Tag className="w-3 h-3" />
              <span>Special Offer</span>
            </span>
          </div>
          <h3 className="text-xl font-serif font-bold text-dark-charcoal">{label}</h3>
          <p className="text-xs text-dark-charcoal/75">
            One-time accessible entry &middot; No subscription or insurance paperwork required.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <div className="text-sm text-dark-charcoal/45 line-through">
              {getStrikethroughPrice(price)}
            </div>
            <div className="text-3xl font-serif font-bold text-muted-green">{price}</div>
          </div>
          <button
            type="button"
            onClick={() => openQuickPay(resolvedVariant, countryOverride)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-dark-charcoal hover:bg-muted-green text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Pay {price} &amp; Book</span>
          </button>
        </div>
      </div>
    );
  }

  // "full" overview (used on Country pages, City pages, Regional hubs & Complete Offering Guide)
  return (
    <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-soft-sage/25 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-[11px] font-bold uppercase tracking-wider text-dark-charcoal">
              <span>{pricing.flag}</span>
              <span>{pricing.countryName} Official Pricing ({pricing.currency})</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
              <Tag className="w-3 h-3" />
              <span>Special Discount Active</span>
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal">
            {title || `Transparent ${pricing.countryName} Pricing (${pricing.currency})`}
          </h3>
          <p className="text-xs text-dark-charcoal/70 mt-1">
            All sessions &amp; programmes tailored to {pricing.countryName} ({pricing.timezoneLabel}) &middot; Zero insurance paperwork.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openQuickPay("growth-circle-plus", countryOverride)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-dark-charcoal hover:bg-muted-green text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Book &amp; Pay ({pricing.currency})</span>
        </button>
      </div>

      {/* Entry Assessments & Workshops */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        <button
          type="button"
          onClick={() => openQuickPay("tic23-test", countryOverride)}
          className="text-left p-3.5 rounded-2xl bg-warm-white border border-soft-sage/35 hover:border-muted-green hover:shadow-xs space-y-1 transition-all cursor-pointer group"
        >
          <div className="text-dark-charcoal/65 font-semibold">TIC23 Self-Discovery Test</div>
          <div className="text-xs text-dark-charcoal/45 line-through">
            {getStrikethroughPrice(pricing.entry.tic23Test)}
          </div>
          <div className="text-xl font-serif font-bold text-dark-charcoal">{pricing.entry.tic23Test}</div>
          <span className="block text-[10px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
        </button>
        <button
          type="button"
          onClick={() => openQuickPay("loneliness-assessment", countryOverride)}
          className="text-left p-3.5 rounded-2xl bg-warm-white border border-soft-sage/35 hover:border-muted-green hover:shadow-xs space-y-1 transition-all cursor-pointer group"
        >
          <div className="text-dark-charcoal/65 font-semibold">Loneliness Assessment</div>
          <div className="text-xs text-dark-charcoal/45 line-through">
            {getStrikethroughPrice(pricing.entry.lonelinessAssessment)}
          </div>
          <div className="text-xl font-serif font-bold text-dark-charcoal">{pricing.entry.lonelinessAssessment}</div>
          <span className="block text-[10px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
        </button>
        <button
          type="button"
          onClick={() => openQuickPay("discovery-experience", countryOverride)}
          className="text-left p-3.5 rounded-2xl bg-warm-white border border-soft-sage/35 hover:border-muted-green hover:shadow-xs space-y-1 transition-all cursor-pointer group"
        >
          <div className="text-dark-charcoal/65 font-semibold">Discovery Experience</div>
          <div className="text-xs text-dark-charcoal/45 line-through">
            {getStrikethroughPrice(pricing.entry.discoveryExperience)}
          </div>
          <div className="text-xl font-serif font-bold text-dark-charcoal">{pricing.entry.discoveryExperience}</div>
          <span className="block text-[10px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
        </button>
        <button
          type="button"
          onClick={() => openQuickPay("single-workshop", countryOverride)}
          className="text-left p-3.5 rounded-2xl bg-warm-white border border-soft-sage/35 hover:border-muted-green hover:shadow-xs space-y-1 transition-all cursor-pointer group"
        >
          <div className="text-dark-charcoal/65 font-semibold">Single Workshop</div>
          <div className="text-xs text-dark-charcoal/45 line-through">
            {getStrikethroughPrice(pricing.entry.singleWorkshop)}
          </div>
          <div className="text-xl font-serif font-bold text-dark-charcoal">{pricing.entry.singleWorkshop}</div>
          <span className="block text-[10px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
        </button>
        <button
          type="button"
          onClick={() => openQuickPay("three-workshop-bundle", countryOverride)}
          className="text-left p-3.5 rounded-2xl bg-soft-sage/20 border border-muted-green/40 hover:border-muted-green hover:shadow-xs space-y-1 transition-all cursor-pointer group"
        >
          <div className="text-muted-green font-bold">Any 3 Workshops Bundle</div>
          <div className="text-xs text-dark-charcoal/45 line-through">
            {getStrikethroughPrice(pricing.entry.threeWorkshopBundle)}
          </div>
          <div className="text-xl font-serif font-bold text-muted-green">{pricing.entry.threeWorkshopBundle}</div>
          <span className="block text-[10px] font-semibold text-muted-green group-hover:underline">Pay &rarr;</span>
        </button>
      </div>

      {/* Programmes & Growth Circle Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
        <div className="lg:col-span-7 rounded-2xl bg-warm-white/80 border border-soft-sage/35 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-serif font-bold text-dark-charcoal">
              INNERVA &middot; KINORA &middot; NEXTORA
            </span>
            <span className="text-[10px] font-semibold text-muted-green uppercase">Per Programme</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-soft-sage/35 text-dark-charcoal/65">
                  <th className="py-1.5 pr-2 font-semibold">Format</th>
                  <th className="py-1.5 px-2 font-semibold text-center">Teenagers</th>
                  <th className="py-1.5 px-2 font-semibold text-center">Adults</th>
                  <th className="py-1.5 pl-2 font-semibold text-center">Children</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-sage/20">
                <tr>
                  <td className="py-2 pr-2 font-semibold text-dark-charcoal">Group (8 Wks)</td>
                  <td className="py-2 px-2 text-center">
                    <button type="button" onClick={() => openQuickPay("group-8w-teen", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.group8Weeks.teen} />
                    </button>
                  </td>
                  <td className="py-2 px-2 text-center">
                    <button type="button" onClick={() => openQuickPay("group-8w-adult", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.group8Weeks.adult} />
                    </button>
                  </td>
                  <td className="py-2 pl-2 text-center">
                    <button type="button" onClick={() => openQuickPay("group-8w-child", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.group8Weeks.child} />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-2 font-semibold text-dark-charcoal">Private 1-to-1</td>
                  <td className="py-2 px-2 text-center">
                    <button type="button" onClick={() => openQuickPay("private-8w-teen", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.private8Weeks.teen} />
                    </button>
                  </td>
                  <td className="py-2 px-2 text-center">
                    <button type="button" onClick={() => openQuickPay("private-8w-adult", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.private8Weeks.adult} />
                    </button>
                  </td>
                  <td className="py-2 pl-2 text-center">
                    <button type="button" onClick={() => openQuickPay("private-8w-child", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.private8Weeks.child} />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-2 font-semibold text-dark-charcoal">Complete Journey</td>
                  <td className="py-2 px-2 text-center">
                    <button type="button" onClick={() => openQuickPay("complete-journey-teen", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.completeJourney.teen} highlight />
                    </button>
                  </td>
                  <td className="py-2 px-2 text-center">
                    <button type="button" onClick={() => openQuickPay("complete-journey-adult", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.completeJourney.adult} highlight />
                    </button>
                  </td>
                  <td className="py-2 pl-2 text-center">
                    <button type="button" onClick={() => openQuickPay("complete-journey-child", countryOverride)} className="w-full rounded hover:bg-soft-sage/20 py-0.5 cursor-pointer">
                      <TableDiscountPrice price={pricing.programmes.completeJourney.child} highlight />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-amber-50/50 via-white to-soft-sage/15 border border-soft-sage/35 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-serif font-bold text-dark-charcoal">
              The Growth Circle Membership
            </span>
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
              Monthly
            </span>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => openQuickPay("growth-circle-plus", countryOverride)}
              className="w-full text-left flex items-center justify-between p-3 rounded-xl bg-white border-2 border-muted-green/65 hover:border-muted-green text-xs transition-all cursor-pointer group"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-dark-charcoal">Plus</span>
                  <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-muted-green text-white">
                    Most Popular
                  </span>
                </div>
                <div className="text-[10px] text-dark-charcoal/70">Community &amp; live guided sessions &middot; <span className="text-muted-green font-semibold group-hover:underline">Pay &rarr;</span></div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-dark-charcoal/45 line-through">
                  {getStrikethroughPrice(pricing.membership.plus)}/mo
                </div>
                <div className="font-serif font-bold text-base text-muted-green">
                  {pricing.membership.plus}/mo
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => openQuickPay("growth-circle-premium", countryOverride)}
              className="w-full text-left flex items-center justify-between p-3 rounded-xl bg-white border border-soft-sage/35 hover:border-muted-green text-xs transition-all cursor-pointer group"
            >
              <div>
                <div className="font-bold text-dark-charcoal">Premium</div>
                <div className="text-[10px] text-dark-charcoal/65">Extra activities &amp; 1-on-1 reviews &middot; <span className="text-muted-green font-semibold group-hover:underline">Pay &rarr;</span></div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-dark-charcoal/45 line-through">
                  {getStrikethroughPrice(pricing.membership.premium)}/mo
                </div>
                <div className="font-serif font-bold text-base text-dark-charcoal">
                  {pricing.membership.premium}/mo
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-dark-charcoal/80 pt-2 border-t border-soft-sage/20">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-muted-green" />
          <span>100% Local {pricing.currency} Pricing</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-muted-green" />
          <span>Growth Circle: <strong>{pricing.membership.plus} &ndash; {pricing.membership.premium}/mo</strong></span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-muted-green" />
          <span>Corporate &amp; Schools: <strong>From {pricing.corporate.awareness90Min}</strong></span>
        </span>
      </div>
    </div>
  );
}
