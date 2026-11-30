"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, ArrowRight, Users, Smile } from "lucide-react";

interface CategoryCard {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
}

export default function SupportCategoriesSection() {
  const categories: CategoryCard[] = [
    {
      id: "loneliness",
      title: "Feeling Lonely",
      subtitle: "Most Requested • Isolation & Solitude",
      slug: "/feeling-lonely",
    },
    {
      id: "heartbreak",
      title: "Heartbreak",
      subtitle: "Heart Healing • Breakups & Grief",
      slug: "/heartbreak-support",
    },
    {
      id: "divorce",
      title: "Divorce",
      subtitle: "Life Transition • Starting Over",
      slug: "/divorce-support",
    },
    {
      id: "separation",
      title: "Separation",
      subtitle: "Emotional Limbo • Rebuilding",
      slug: "/separation-support",
    },
    {
      id: "relationship",
      title: "Relationship Problems",
      subtitle: "Partnership • Trust & Friction",
      slug: "/relationship-support",
    },
    {
      id: "marriage",
      title: "Marriage Problems",
      subtitle: "Confidential • Unspoken Fatigue",
      slug: "/marriage-problems",
    },
    {
      id: "family",
      title: "Family Conflicts",
      subtitle: "Domestic Peace • Family Support",
      slug: "/family-problems",
    },
    {
      id: "grief",
      title: "Grief and Loss",
      subtitle: "Bereavement • Loving Memories",
      slug: "/grief-support",
    },
    {
      id: "stress",
      title: "Emotional Stress",
      subtitle: "Mental Calm • Overwhelm Release",
      slug: "/emotional-stress-support",
    },
    {
      id: "overthinking",
      title: "Overthinking",
      subtitle: "Thought Loops • 3 AM Relief",
      slug: "/overthinking-support",
    },
    {
      id: "misunderstood",
      title: "Feeling Misunderstood",
      subtitle: "Empathy • Validation & Care",
      slug: "/feeling-misunderstood",
    },
    {
      id: "someone",
      title: "Someone to Talk To",
      subtitle: "1-on-1 • 24/7 Human Listening",
      slug: "/someone-to-talk",
    },
  ];

  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-warm-white via-light-beige/30 to-warm-white border-t border-soft-sage/30 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-soft-sage/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-10">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-soft-sage/40 text-xs font-semibold text-muted-green shadow-xs">
            <ShieldCheck className="w-4 h-4 text-muted-green" />
            <span>100% Private &bull; No Clinical Judgment</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-dark-charcoal tracking-tight leading-[1.2]">
            What Are You Going Through? <br className="hidden sm:inline" />
            <span className="italic font-normal text-muted-green">You Can Talk About It Here.</span>
          </h2>

          <p className="text-xs sm:text-sm text-dark-charcoal/75 leading-relaxed">
            There is no emotional burden too small, too confusing, or too heavy. Every situation below opens a complete, in-depth guide with dedicated human listeners ready to connect.
          </p>
        </div>

        {/* Categories 2-Column Grid (Image 2 style) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={c.slug}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-soft-sage/40 hover:border-muted-green shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all group block space-y-1 cursor-pointer"
            >
              <div className="font-semibold text-xs sm:text-sm text-dark-charcoal group-hover:text-muted-green transition-colors">
                {c.title}
              </div>
              <div className="text-[11px] text-dark-charcoal/50 leading-snug">
                {c.subtitle}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
