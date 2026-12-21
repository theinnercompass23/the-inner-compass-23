"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  Layers,
  Sparkles,
  Users,
  User,
  Route,
  ChevronRight,
  Building2,
  Tag,
} from "lucide-react";
import { useGeo } from "@/context/GeoContext";
import { useLeads } from "@/context/LeadContext";
import { getStrikethroughPrice, resolveRegionPricing } from "@/data/pricing";
import { buildDirectWhatsAppUrl } from "@/lib/constants";

const PATHWAYS = [
  {
    badge: "Pathway 01 · Foundation",
    title: "INNERVA",
    href: "/articles/innerva",
    subtitle: "Discover Yourself",
    description:
      "Build deep self-awareness, emotional intelligence, identity clarity, and unshakeable inner confidence.",
    tags: ["Self-Awareness", "Identity", "Emotional Intelligence", "Inner Confidence"],
    gradient: "from-white via-emerald-50/40 to-soft-sage/25",
    badgeBg: "bg-muted-green text-white",
  },
  {
    badge: "Pathway 02 · Connection",
    title: "KINORA",
    href: "/articles/kinora",
    subtitle: "Connect With Others",
    description:
      "Develop social confidence, authentic communication, empathy, meaningful relationships, and true belonging.",
    tags: ["Social Confidence", "Communication", "Empathy", "Relationships"],
    gradient: "from-white via-amber-50/45 to-soft-sage/20",
    badgeBg: "bg-dark-charcoal text-white",
  },
  {
    badge: "Pathway 03 · Mastery",
    title: "NEXTORA",
    href: "/articles/nextora",
    subtitle: "Grow Beyond Limits",
    description:
      "Step into independence, decisive thinking, leadership, emotional resilience, and everyday life skills.",
    tags: ["Independence", "Decision-Making", "Leadership", "Resilience"],
    gradient: "from-white via-sky-50/45 to-soft-sage/25",
    badgeBg: "bg-sage-700 text-white",
  },
  {
    badge: "Membership · Recurring",
    title: "THE GROWTH CIRCLE",
    href: "/articles/the-growth-circle",
    subtitle: "Belong. Participate. Keep Growing.",
    description:
      "Our signature recurring membership community with live sessions, guided discussions, monthly challenges, and lasting connection.",
    tags: ["Live Sessions", "Community", "Growth Challenges", "Continued Connection"],
    gradient: "from-white via-amber-50/50 to-orange-50/30",
    badgeBg: "bg-amber-700 text-white",
  },
];

const EXPERIENCES = [
  {
    badge: "Entry Point 01 · Assessment",
    title: "Loneliness & Connection Assessment",
    href: "/articles/loneliness-and-connection-assessment",
    subtitle: "Understand Your Disconnection. Rediscover Connection.",
    description:
      "Explore loneliness patterns, social disconnection, emotional needs, and clear steps to build meaningful relationships.",
    tags: ["Loneliness Patterns", "Emotional Needs", "Personal Clarity"],
  },
  {
    badge: "Entry Point 02 · Assessment",
    title: "TIC23 Self-Discovery Test",
    href: "/articles/tic23-self-discovery-test",
    subtitle: "Understand Who You Are. Discover What's Within.",
    description:
      "Uncover your core identity, values, self-awareness, personal strengths, and inner direction through The Inner Compass 23.",
    tags: ["Identity & Values", "Strengths", "Inner Direction"],
  },
  {
    badge: "Entry Point 03 · Guided Intro",
    title: "The Discovery Experience",
    href: "/articles/the-discovery-experience",
    subtitle: "Experience Growth Before You Begin.",
    description:
      "An introductory interactive experience to understand our approach, join guided activities, and find your ideal pathway.",
    tags: ["Interactive Intro", "Guided Activities", "Pathway Matching"],
  },
  {
    badge: "Continuing Growth · Membership",
    title: "The Growth Circle",
    href: "/articles/the-growth-circle",
    subtitle: "Belong. Participate. Keep Growing.",
    description:
      "Our signature recurring membership community with live sessions, guided discussions, monthly challenges, and lasting connection.",
    tags: ["Live Sessions", "Community", "Monthly Challenges"],
  },
  {
    badge: "Open Entry · Live Workshops",
    title: "Special Themed Workshops",
    href: "/articles/special-themed-workshops",
    subtitle: "One Topic. One Experience. One Opportunity to Grow.",
    description:
      "Individually accessible live workshops—join any single topic without committing to a full programme.",
    tags: [
      "The Art of Listening",
      "Anger Misunderstood",
      "Confidence Reset",
      "Relationship Clarity",
      "Speak Without Fear",
    ],
  },
];

const AUDIENCES = [
  "Teenagers",
  "Adults",
  "Shy & Socially Hesitant Children",
  "Children with Diverse Abilities",
];

const PARTICIPATION = [
  { icon: Users, label: "Group Interaction" },
  { icon: User, label: "Private One-to-One" },
  { icon: Route, label: "Complete Journey" },
];

const LEVELS = [
  { level: "Level 1", name: "Foundation" },
  { level: "Level 2", name: "Development" },
  { level: "Level 3", name: "Mastery & Application" },
];

function DiscountPriceCell({
  price,
  highlight = false,
}: {
  price: string;
  highlight?: boolean;
}) {
  const mrp = getStrikethroughPrice(price);
  return (
    <div className="flex flex-col items-center leading-tight">
      <span className="text-[10px] text-dark-charcoal/45 line-through font-normal">
        {mrp}
      </span>
      <span className={`font-bold ${highlight ? "text-muted-green" : "text-dark-charcoal"}`}>
        {price}
      </span>
    </div>
  );
}

export default function CompleteOfferingSection({
  countryOverride,
}: {
  countryOverride?: string;
} = {}) {
  const { pricing: geoPricing } = useGeo();
  const { openQuickPay } = useLeads();
  const pricing = countryOverride ? resolveRegionPricing(countryOverride) : geoPricing;

  const pathwayPriceMap: Record<
    string,
    { prefix?: string; mrp: string; main: string; suffix?: string; sub: string }
  > = {
    INNERVA: {
      prefix: "From ",
      mrp: getStrikethroughPrice(pricing.programmes.group8Weeks.teen),
      main: pricing.programmes.group8Weeks.teen,
      sub: "8-Wk Group · Private & Complete Journey available",
    },
    KINORA: {
      prefix: "From ",
      mrp: getStrikethroughPrice(pricing.programmes.group8Weeks.teen),
      main: pricing.programmes.group8Weeks.teen,
      sub: "8-Wk Group · Private & Complete Journey available",
    },
    NEXTORA: {
      prefix: "From ",
      mrp: getStrikethroughPrice(pricing.programmes.group8Weeks.teen),
      main: pricing.programmes.group8Weeks.teen,
      sub: "8-Wk Group · Private & Complete Journey available",
    },
    "THE GROWTH CIRCLE": {
      mrp: getStrikethroughPrice(pricing.membership.plus),
      main: pricing.membership.plus,
      suffix: "/mo",
      sub: `Plus Plan · Premium ${pricing.membership.premium}/mo`,
    },
  };

  const renderExperiencePrice = (title: string) => {
    if (title === "Loneliness & Connection Assessment") {
      const p = pricing.entry.lonelinessAssessment;
      return (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-muted-green/30 text-xs font-serif font-bold text-dark-charcoal shadow-2xs">
          <span className="line-through text-dark-charcoal/45 font-normal text-[11px]">
            {getStrikethroughPrice(p)}
          </span>
          <span className="text-muted-green">{p}</span>
        </span>
      );
    }
    if (title === "TIC23 Self-Discovery Test") {
      const p = pricing.entry.tic23Test;
      return (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-muted-green/30 text-xs font-serif font-bold text-dark-charcoal shadow-2xs">
          <span className="line-through text-dark-charcoal/45 font-normal text-[11px]">
            {getStrikethroughPrice(p)}
          </span>
          <span className="text-muted-green">{p}</span>
        </span>
      );
    }
    if (title === "The Discovery Experience") {
      const p = pricing.entry.discoveryExperience;
      return (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-muted-green/30 text-xs font-serif font-bold text-dark-charcoal shadow-2xs">
          <span className="line-through text-dark-charcoal/45 font-normal text-[11px]">
            {getStrikethroughPrice(p)}
          </span>
          <span className="text-muted-green">{p}</span>
        </span>
      );
    }
    if (title === "The Growth Circle") {
      const p = pricing.membership.plus;
      return (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-muted-green/30 text-xs font-serif font-bold text-dark-charcoal shadow-2xs">
          <span className="text-[11px] font-sans font-medium text-dark-charcoal/65">From</span>
          <span className="line-through text-dark-charcoal/45 font-normal text-[11px]">
            {getStrikethroughPrice(p)}
          </span>
          <span className="text-muted-green">{p}/mo</span>
        </span>
      );
    }
    if (title === "Special Themed Workshops") {
      const single = pricing.entry.singleWorkshop;
      const bundle = pricing.entry.threeWorkshopBundle;
      return (
        <span className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-muted-green/30 text-xs font-serif font-bold text-dark-charcoal shadow-2xs">
          <span className="line-through text-dark-charcoal/45 font-normal text-[11px]">
            {getStrikethroughPrice(single)}
          </span>
          <span className="text-muted-green">{single}</span>
          <span className="text-dark-charcoal/60 font-sans font-normal text-[11px]">/ workshop &middot; 3-Bundle</span>
          <span className="line-through text-dark-charcoal/45 font-normal text-[11px]">
            {getStrikethroughPrice(bundle)}
          </span>
          <span className="text-muted-green">{bundle}</span>
        </span>
      );
    }
    return null;
  };

  return (
    <section
      id="complete-offering"
      className="py-14 sm:py-22 bg-warm-white border-t border-soft-sage/30 w-full overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-soft-sage/25 border border-muted-green/30 text-dark-charcoal text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-muted-green" />
            <span>Box 1 &bull; Flagship Programmes</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-dark-charcoal tracking-tight">
            Our Three Signature Growth Pathways
          </h2>
          <p className="text-sm sm:text-base text-dark-charcoal/75 leading-relaxed">
            Three programmes designed to develop confidence, connection, and independence.
          </p>
          <div className="pt-1">
            <Link
              href="/articles/growth-pathways-and-experiences"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-muted-green hover:text-dark-charcoal transition-colors"
            >
              <span>Read Complete Offering Guide &amp; FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 1. SIGNATURE GROWTH PATHWAYS & THE GROWTH CIRCLE (Mobile: Horizontal Scroll | Desktop: 4-Col Grid) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between md:hidden text-xs font-medium text-dark-charcoal/60 px-1">
            <span>Swipe to explore pathways &amp; membership</span>
            <span className="inline-flex items-center gap-1 text-muted-green font-semibold">
              Swipe Left / Right <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            {PATHWAYS.map((item) => {
              const pInfo = pathwayPriceMap[item.title];
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`w-[84vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-center rounded-3xl p-6 sm:p-7 bg-gradient-to-br ${item.gradient} border-2 border-muted-green/35 hover:border-muted-green shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col justify-between text-center relative overflow-hidden`}
                >
                  <div className="space-y-3.5">
                    <div className="flex justify-center">
                      <span
                        className={`inline-flex items-center px-3.5 py-1 rounded-full ${item.badgeBg} text-[11px] font-bold uppercase tracking-wider shadow-2xs`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-charcoal group-hover:text-muted-green transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-green mt-1">
                        {item.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-dark-charcoal/80 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-white/90 border border-soft-sage/50 text-[11px] font-semibold text-dark-charcoal/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {pInfo && (
                      <div className="pt-2">
                        <div className="inline-flex flex-col items-center px-3.5 py-1.5 rounded-2xl bg-white/95 border border-muted-green/25 shadow-2xs">
                          <div className="flex items-baseline gap-1.5">
                            {pInfo.prefix && (
                              <span className="text-[11px] font-medium text-dark-charcoal/65">
                                {pInfo.prefix}
                              </span>
                            )}
                            <span className="text-xs text-dark-charcoal/45 line-through">
                              {pInfo.mrp}
                            </span>
                            <span className="text-sm font-serif font-bold text-muted-green">
                              {pInfo.main}
                              {pInfo.suffix || ""}
                            </span>
                          </div>
                          <span className="text-[10px] text-dark-charcoal/65">
                            {pInfo.sub}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-5 flex justify-center">
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-dark-charcoal group-hover:bg-black text-white shadow-sm transition-all">
                      <span>Explore {item.title}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Audience Categories, Ways to Participate & Growth Levels Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-soft-sage/40 p-5 sm:p-6 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-green">
              <Users className="w-4 h-4" />
              <span>Our Four Audience Categories</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {AUDIENCES.map((audience) => (
                <div
                  key={audience}
                  className="rounded-xl bg-warm-white border border-soft-sage/40 p-2.5 text-center flex items-center justify-center"
                >
                  <span className="text-[11px] font-semibold text-dark-charcoal leading-snug">
                    {audience}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-soft-sage/40 p-5 sm:p-6 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-green">
              <Sparkles className="w-4 h-4" />
              <span>Three Ways to Participate</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {PARTICIPATION.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="rounded-xl bg-warm-white border border-soft-sage/40 p-2.5 text-center flex flex-col items-center justify-center gap-1.5"
                >
                  <Icon className="w-4 h-4 text-muted-green" />
                  <span className="text-[11px] font-semibold text-dark-charcoal leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-soft-sage/40 p-5 sm:p-6 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-green">
              <Layers className="w-4 h-4" />
              <span>Three Progressive Growth Levels</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {LEVELS.map((l) => (
                <div
                  key={l.level}
                  className="rounded-xl bg-warm-white border border-soft-sage/40 p-2.5 text-center flex flex-col items-center justify-center gap-1"
                >
                  <span className="px-1.5 py-0.5 rounded-full bg-soft-sage/30 text-[10px] font-bold uppercase text-dark-charcoal">
                    {l.level}
                  </span>
                  <span className="text-[11px] font-semibold text-dark-charcoal leading-tight">
                    {l.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transparent Country-Localized Pricing Breakdown (Auto-Detected, Zero Dropdowns) */}
        <div className="rounded-3xl bg-white border border-soft-sage/45 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-soft-sage/25 pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-sage/25 text-dark-charcoal text-[11px] font-bold uppercase tracking-wider">
                  <span>{pricing.flag}</span>
                  <span>{pricing.countryName} Pricing ({pricing.currency})</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  <Tag className="w-3 h-3" />
                  <span>Special Offer Active</span>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal">
                Programme &amp; Membership Investment
              </h3>
              <p className="text-xs text-dark-charcoal/70">
                Educational personal-development &amp; social-confidence programmes &middot; No insurance required.
              </p>
            </div>
            <span className="text-[11px] font-medium text-muted-green">
              {pricing.timezoneLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Three Main Programmes Matrix */}
            <div className="lg:col-span-7 rounded-2xl bg-warm-white/80 border border-soft-sage/35 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-serif font-bold text-dark-charcoal">
                  INNERVA &middot; KINORA &middot; NEXTORA
                </h4>
                <span className="text-[11px] font-semibold text-muted-green">
                  Per Programme
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-soft-sage/35 text-dark-charcoal/65">
                      <th className="py-2 pr-3 font-semibold">Format</th>
                      <th className="py-2 px-2 font-semibold text-center">Teenagers</th>
                      <th className="py-2 px-2 font-semibold text-center">Adults</th>
                      <th className="py-2 pl-2 font-semibold text-center">Children</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-soft-sage/20">
                    <tr>
                      <td className="py-2.5 pr-3">
                        <div className="font-semibold text-dark-charcoal">Group Interaction</div>
                        <div className="text-[10px] text-dark-charcoal/60">8 Weeks</div>
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("group-8w-teen", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.group8Weeks.teen} />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("group-8w-adult", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.group8Weeks.adult} />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                      <td className="py-2.5 pl-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("group-8w-child", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.group8Weeks.child} />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3">
                        <div className="font-semibold text-dark-charcoal">Private 1-to-1</div>
                        <div className="text-[10px] text-dark-charcoal/60">8 Weeks</div>
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("private-8w-teen", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.private8Weeks.teen} />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("private-8w-adult", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.private8Weeks.adult} />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                      <td className="py-2.5 pl-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("private-8w-child", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.private8Weeks.child} />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3">
                        <div className="font-semibold text-dark-charcoal">Complete Journey</div>
                        <div className="text-[10px] text-dark-charcoal/60">16&ndash;24 Weeks</div>
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("complete-journey-teen", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.completeJourney.teen} highlight />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("complete-journey-adult", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.completeJourney.adult} highlight />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                      <td className="py-2.5 pl-2 text-center">
                        <button
                          type="button"
                          onClick={() => openQuickPay("complete-journey-child", countryOverride)}
                          className="w-full rounded-lg p-1 hover:bg-soft-sage/15 transition-colors cursor-pointer group"
                          title="Book & Pay via Cashfree"
                        >
                          <DiscountPriceCell price={pricing.programmes.completeJourney.child} highlight />
                          <span className="block text-[9px] font-semibold text-muted-green opacity-80 group-hover:underline mt-0.5">
                            Pay &rarr;
                          </span>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* The Growth Circle Membership Tiers (Plus & Premium Only — Basic Removed) */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-amber-50/50 via-white to-soft-sage/15 border border-soft-sage/35 p-4 sm:p-5 flex flex-col justify-between space-y-3">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-serif font-bold text-dark-charcoal">
                    The Growth Circle Membership
                  </h4>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                    Monthly
                  </span>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openQuickPay("growth-circle-plus", countryOverride)}
                    className="w-full text-left flex items-center justify-between p-3.5 rounded-xl bg-white border-2 border-muted-green/65 hover:border-muted-green shadow-2xs hover:shadow-sm text-xs transition-all cursor-pointer group"
                  >
                    <div className="pr-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-dark-charcoal text-sm">Plus</span>
                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-muted-green text-white">
                          Most Popular
                        </span>
                      </div>
                      <div className="text-[11px] text-dark-charcoal/70 mt-0.5">
                        Live guided sessions, community &amp; monthly growth challenges
                      </div>
                      <span className="inline-block text-[10px] font-semibold text-muted-green group-hover:underline mt-1">
                        Pay &amp; Join via Cashfree &rarr;
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[11px] text-dark-charcoal/45 line-through">
                        {getStrikethroughPrice(pricing.membership.plus)}/mo
                      </div>
                      <div className="font-serif font-bold text-base sm:text-lg text-muted-green">
                        {pricing.membership.plus}/mo
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => openQuickPay("growth-circle-premium", countryOverride)}
                    className="w-full text-left flex items-center justify-between p-3.5 rounded-xl bg-white border border-soft-sage/35 hover:border-muted-green/60 hover:shadow-sm text-xs transition-all cursor-pointer group"
                  >
                    <div className="pr-2">
                      <div className="font-bold text-dark-charcoal text-sm">Premium</div>
                      <div className="text-[11px] text-dark-charcoal/65 mt-0.5">
                        All Plus benefits, extra facilitated activities &amp; 1-on-1 progress reviews
                      </div>
                      <span className="inline-block text-[10px] font-semibold text-muted-green group-hover:underline mt-1">
                        Pay &amp; Join via Cashfree &rarr;
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[11px] text-dark-charcoal/45 line-through">
                        {getStrikethroughPrice(pricing.membership.premium)}/mo
                      </div>
                      <div className="font-serif font-bold text-base text-dark-charcoal">
                        {pricing.membership.premium}/mo
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-dark-charcoal/60 pt-1">
                Flexible monthly recurring membership &middot; Cancel anytime with zero lock-in.
              </p>
            </div>
          </div>

          {/* Corporate & Institutional Programmes Strip */}
          <div className="rounded-2xl bg-dark-charcoal text-warm-white p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-soft-sage">
                <Building2 className="w-3.5 h-3.5" />
                <span>Corporate, Schools &amp; Institutional Programmes</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/90">
                <span>
                  90-Min Workshop:{" "}
                  <span className="line-through text-white/45 mr-1">
                    {getStrikethroughPrice(pricing.corporate.awareness90Min)}
                  </span>
                  <strong>{pricing.corporate.awareness90Min}</strong>
                </span>
                <span>
                  &bull; Half-Day:{" "}
                  <span className="line-through text-white/45 mr-1">
                    {getStrikethroughPrice(pricing.corporate.halfDayWorkshop)}
                  </span>
                  <strong>{pricing.corporate.halfDayWorkshop}</strong>
                </span>
                <span>
                  &bull; 4-Wk Group:{" "}
                  <span className="line-through text-white/45 mr-1">
                    {getStrikethroughPrice(pricing.corporate.fourWeekGroup)}
                  </span>
                  <strong>{pricing.corporate.fourWeekGroup}</strong>
                </span>
                <span>
                  &bull; 8-Wk Institutional:{" "}
                  <span className="line-through text-white/45 mr-1">
                    {getStrikethroughPrice(pricing.corporate.eightWeekInstitutional)}
                  </span>
                  <strong>{pricing.corporate.eightWeekInstitutional}</strong>
                </span>
                <span>
                  &bull; Custom: <strong>{pricing.corporate.customTransformation}</strong>
                </span>
              </div>
            </div>
            <a
              href={buildDirectWhatsAppUrl(`Hello, I would like to enquire about Corporate / Institutional programmes (${pricing.countryName} pricing).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white text-dark-charcoal hover:bg-soft-sage/30 hover:text-white text-xs font-semibold transition-colors shrink-0"
            >
              <span>Enquire for Organisations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Highlighted Centered Children & Youth Support Banner (S.C.O.U.T) - Right Above Box 2 */}
        <div className="pt-6 sm:pt-8 pb-4 flex flex-col items-center justify-center w-full">
          <div className="flex items-center justify-center gap-2 mb-3.5">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300/90 text-amber-950 text-xs font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Special Highlight &bull; S.C.O.U.T Children &amp; Youth Support</span>
            </span>
          </div>

          <Link
            href="/support-for-children"
            className="w-full max-w-5xl rounded-[2.5rem] p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-[#FFF9F3] via-[#FFF3E6] to-[#FEEAD3] border-2 border-amber-300/85 hover:border-amber-500 shadow-[0_12px_45px_-8px_rgba(217,119,6,0.18)] hover:shadow-[0_20px_55px_-8px_rgba(217,119,6,0.28)] hover:-translate-y-1.5 transition-all duration-300 group block text-center cursor-pointer relative overflow-hidden ring-4 ring-amber-400/25 hover:ring-amber-400/45"
          >
            <div className="absolute -top-16 -right-16 w-80 h-80 bg-amber-300/35 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-orange-300/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-5">
              {/* Highlight Badge & S.C.O.U.T Emblem */}
              <div className="flex items-center justify-center gap-3">
                <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-amber-300 bg-white p-0.5 shadow-xs">
                  <Image
                    src="/scl/scout-logo-clean.png"
                    alt="S.C.O.U.T Logo"
                    fill
                    sizes="40px"
                    className="object-contain"
                  />
                </div>
                <div className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-1.5 rounded-full bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white text-xs sm:text-xs font-bold uppercase tracking-wider shadow-sm">
                  <Sparkles className="w-3 h-3 text-amber-200" />
                  <span>S.C.O.U.T &bull; CHILDREN &amp; YOUTH SUPPORT</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#2A180E] group-hover:text-[#B45309] transition-colors leading-[1.2] max-w-3xl mx-auto">
                S.C.O.U.T: Helping Every Child Find Their Voice and Their Place
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#4E3424]/90 max-w-2xl mx-auto leading-relaxed">
                Dedicated support for shy, introverted, single, and specially-abled children to overcome loneliness, develop confident communication, and build meaningful peer friendships.
              </p>

              {/* Specialized Cohort Tags */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <span className="px-4 py-2 rounded-full bg-white/95 text-[#4E3424] border border-amber-200/90 text-xs sm:text-sm font-medium shadow-2xs group-hover:border-amber-400 group-hover:bg-amber-50/70 transition-colors">
                  Social Skills Training
                </span>
                <span className="px-4 py-2 rounded-full bg-white/95 text-[#4E3424] border border-amber-200/90 text-xs sm:text-sm font-medium shadow-2xs group-hover:border-amber-400 group-hover:bg-amber-50/70 transition-colors">
                  Feeling Shy (Introvert)
                </span>
                <span className="px-4 py-2 rounded-full bg-white/95 text-[#4E3424] border border-amber-200/90 text-xs sm:text-sm font-medium shadow-2xs group-hover:border-amber-400 group-hover:bg-amber-50/70 transition-colors">
                  Single Child
                </span>
                <span className="px-4 py-2 rounded-full bg-white/95 text-[#4E3424] border border-amber-200/90 text-xs sm:text-sm font-medium shadow-2xs group-hover:border-amber-400 group-hover:bg-amber-50/70 transition-colors">
                  Specially Abled Loneliness
                </span>
              </div>

              {/* Localized Children Programme Pricing Pill with Strikethrough Discount */}
              <div className="pt-1 flex justify-center">
                <span className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-amber-300/80 text-xs font-semibold text-[#4E3424] shadow-2xs">
                  <span>
                    8-Wk Group:{" "}
                    <span className="line-through text-[#4E3424]/45 font-normal mr-1">
                      {getStrikethroughPrice(pricing.programmes.group8Weeks.child)}
                    </span>
                    <strong className="text-[#9A3412]">{pricing.programmes.group8Weeks.child}</strong>
                  </span>
                  <span>&bull;</span>
                  <span>
                    Private 1-to-1:{" "}
                    <span className="line-through text-[#4E3424]/45 font-normal mr-1">
                      {getStrikethroughPrice(pricing.programmes.private8Weeks.child)}
                    </span>
                    <strong className="text-[#9A3412]">{pricing.programmes.private8Weeks.child}</strong>
                  </span>
                  <span>&bull;</span>
                  <span>
                    Complete Journey:{" "}
                    <span className="line-through text-[#4E3424]/45 font-normal mr-1">
                      {getStrikethroughPrice(pricing.programmes.completeJourney.child)}
                    </span>
                    <strong className="text-[#9A3412]">{pricing.programmes.completeJourney.child}</strong>
                  </span>
                </span>
              </div>

              {/* Action Button */}
              <div className="pt-3 flex justify-center">
                <span className="inline-flex items-center gap-2.5 px-8 py-3.5 sm:px-9 sm:py-4 rounded-full text-sm sm:text-base font-bold bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#C2410C] group-hover:from-[#B45309] group-hover:via-[#D97706] group-hover:to-[#9A3412] text-white shadow-lg shadow-orange-900/15 group-hover:shadow-xl group-hover:shadow-orange-900/25 transition-all">
                  <span>Explore S.C.O.U.T for Children</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* 2. BOX 2: ASSESSMENTS & SPECIALISED EXPERIENCES (Mobile: Horizontal Scroll | Desktop: Grid) */}
        <div className="space-y-5 pt-4">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-sage/25 border border-muted-green/30 text-dark-charcoal text-xs font-bold uppercase tracking-wider">
              <span>Box 2 &bull; Additional Offerings &amp; Entry Experiences</span>
            </div>
            <h3 className="text-xl sm:text-3xl font-serif font-bold text-dark-charcoal">
              Our Assessments &amp; Specialised Experiences
            </h3>
            <p className="text-xs sm:text-sm text-dark-charcoal/75">
              Focused entry experiences, specialised learning and opportunities to explore our approach.
            </p>
          </div>

          <div className="flex items-center justify-between md:hidden text-xs font-medium text-dark-charcoal/60 px-1">
            <span>Swipe to explore experiences</span>
            <span className="inline-flex items-center gap-1 text-muted-green font-semibold">
              Scroll <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            {EXPERIENCES.map((exp, idx) => (
              <Link
                key={exp.title}
                href={exp.href}
                className={`w-[84vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-center rounded-3xl p-6 bg-gradient-to-br from-white via-soft-sage/15 to-amber-50/40 border-2 border-muted-green/30 hover:border-muted-green shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col justify-between text-center ${
                  idx === EXPERIENCES.length - 1 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-muted-green/15 text-dark-charcoal text-[11px] font-bold uppercase tracking-wider">
                      {exp.badge}
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-serif font-bold text-dark-charcoal group-hover:text-muted-green transition-colors">
                    {exp.title}
                  </h4>

                  <p className="text-xs font-semibold text-muted-green">
                    {exp.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-dark-charcoal/80 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-white/90 border border-soft-sage/50 text-[11px] font-semibold text-dark-charcoal/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">{renderExperiencePrice(exp.title)}</div>
                </div>

                <div className="pt-5 flex justify-center">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-dark-charcoal group-hover:bg-black text-white shadow-sm transition-all">
                    <span>Begin This Experience</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Our Purpose Highlight Banner */}
        <div className="pt-2 flex justify-center">
          <div className="w-full max-w-3xl rounded-2xl bg-white border border-soft-sage/40 p-6 sm:p-8 text-center shadow-xs space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-green">
              Our Purpose
            </span>
            <p className="text-base sm:text-lg font-serif font-medium text-dark-charcoal leading-relaxed">
              &ldquo;Help individuals understand themselves, connect meaningfully and develop the confidence to navigate life independently.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
