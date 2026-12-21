"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, ChevronDown, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import RegionSelector from "@/components/RegionSelector";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  const pathname = usePathname();
  const [openSection, setOpenSection] = useState<string | null>(null);

  // Dedicated children support page uses its own isolated S.C.O.U.T footer
  const isChildrenPage = pathname === "/support-for-children" || pathname === "/scout";
  if (isChildrenPage) {
    return null;
  }

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const supportTopics = [
    { label: "Online Counseling", href: "/counseling" },
    { label: "Loneliness Support", href: "/feeling-lonely" },
    { label: "Heartbreak Recovery", href: "/heartbreak-support" },
    { label: "Divorce Support", href: "/divorce-support" },
    { label: "Separation Support", href: "/separation-support" },
    { label: "Marriage Problems", href: "/marriage-problems" },
    { label: "Relationship Difficulties", href: "/relationship-support" },
  ];

  const informationSafety = [
    { label: "Family Problems", href: "/family-problems" },
    { label: "Grief & Loss Support", href: "/grief-support" },
    { label: "Overthinking & Stress", href: "/overthinking-support" },
    { label: "Feeling Misunderstood", href: "/feeling-misunderstood" },
    { label: "Someone to Talk To", href: "/someone-to-talk" },
    { label: "Emotional Stress Relief", href: "/emotional-stress-support" },
  ];

  const pageLinks = [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
    { label: "Local Cities & States", href: "/locations" },
    { label: "Support Topics Hub", href: "/support-topics" },
    { label: "Articles & Perspectives", href: "/articles" },
    { label: "S.C.O.U.T (Children Support)", href: "/support-for-children" },
    { label: "YouTube Channel", href: SOCIAL_LINKS.youtube, external: true },
    { label: "Spotify Podcast", href: SOCIAL_LINKS.spotify, external: true },
    { label: "Instagram (@theinnercompass23)", href: SOCIAL_LINKS.instagram, external: true },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ];

  return (
    <footer className="bg-light-beige/70 border-t border-soft-sage/30 text-dark-charcoal pt-14 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 text-xs">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative w-10 h-10 rounded-full bg-white border-2 border-emerald-600/70 ring-2 ring-emerald-500/25 flex items-center justify-center shadow-xs overflow-hidden p-0.5 shrink-0">
                <Image
                  src="/the-inner-compass-icon.png"
                  alt="The Inner Compass 23"
                  fill
                  sizes="36px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="text-xl font-serif font-bold text-dark-charcoal">
                The Inner Compass 23
              </span>
            </Link>
            <p className="text-dark-charcoal/70 leading-relaxed max-w-sm">
              &ldquo;Sometimes, you just need someone to listen.&rdquo; A private, safe, and confidential human emotional support service for anyone navigating loneliness, separation, divorce, heartbreak, or grief.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/917022480055"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-dark-charcoal/80 inline-flex items-center gap-2 hover:text-[#25D366] transition-colors"
              >
                <span className="w-5 h-5 rounded-full bg-[#25D366] flex items-center justify-center shadow-xs">
                  <WhatsAppIcon className="w-3 h-3" color="#FFFFFF" />
                </span>
                <span className="font-semibold">WhatsApp: +91 7022480055</span>
              </a>

              <a
                href="tel:+917022480055"
                className="text-xs text-dark-charcoal/80 inline-flex items-center gap-1.5 hover:text-emerald-700 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-muted-green" />
                <span className="font-semibold">Call: +91 7022480055</span>
              </a>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF0000]/10 hover:bg-[#FF0000]/20 border border-[#FF0000]/25 text-[#B30000] text-[11px] font-semibold transition-all cursor-pointer"
                aria-label="The Inner Compass 23 on YouTube"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>YouTube</span>
              </a>

              <a
                href={SOCIAL_LINKS.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1DB954]/15 hover:bg-[#1DB954]/25 border border-[#1DB954]/30 text-[#127735] text-[11px] font-semibold transition-all cursor-pointer"
                aria-label="The Inner Compass 23 on Spotify"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                <span>Spotify</span>
              </a>

              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E1306C]/10 hover:bg-[#E1306C]/20 border border-[#E1306C]/25 text-[#AD1F52] text-[11px] font-semibold transition-all cursor-pointer"
                aria-label="The Inner Compass 23 on Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Column 1: Support Topics (Collapsible Accordion on Mobile, Open on Desktop) */}
          <div className="border-b border-soft-sage/30 pb-3 md:border-b-0 md:pb-0">
            <button
              type="button"
              onClick={() => toggleSection("topics")}
              className="w-full flex items-center justify-between md:cursor-default focus:outline-none py-1 md:py-0"
              aria-expanded={openSection === "topics"}
            >
              <h4 className="font-serif font-bold text-dark-charcoal uppercase tracking-wider text-[11px]">
                Support Topics
              </h4>
              <ChevronDown
                className={`w-4 h-4 text-dark-charcoal/60 md:hidden transition-transform duration-200 ${
                  openSection === "topics" ? "rotate-180 text-muted-green" : ""
                }`}
              />
            </button>
            <ul
              className={`space-y-2 text-dark-charcoal/70 pt-2.5 md:pt-3 ${
                openSection === "topics" ? "block" : "hidden md:block"
              }`}
            >
              {supportTopics.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-dark-charcoal transition-colors block py-0.5 md:py-0">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Information & Safety (Collapsible Accordion on Mobile, Open on Desktop) */}
          <div className="border-b border-soft-sage/30 pb-3 md:border-b-0 md:pb-0">
            <button
              type="button"
              onClick={() => toggleSection("safety")}
              className="w-full flex items-center justify-between md:cursor-default focus:outline-none py-1 md:py-0"
              aria-expanded={openSection === "safety"}
            >
              <h4 className="font-serif font-bold text-dark-charcoal uppercase tracking-wider text-[11px]">
                Information &amp; Safety
              </h4>
              <ChevronDown
                className={`w-4 h-4 text-dark-charcoal/60 md:hidden transition-transform duration-200 ${
                  openSection === "safety" ? "rotate-180 text-muted-green" : ""
                }`}
              />
            </button>
            <ul
              className={`space-y-2 text-dark-charcoal/70 pt-2.5 md:pt-3 ${
                openSection === "safety" ? "block" : "hidden md:block"
              }`}
            >
              {informationSafety.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-dark-charcoal transition-colors block py-0.5 md:py-0">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Pages (Collapsible Accordion on Mobile, Open on Desktop) */}
          <div className="border-b border-soft-sage/30 pb-3 md:border-b-0 md:pb-0">
            <button
              type="button"
              onClick={() => toggleSection("pages")}
              className="w-full flex items-center justify-between md:cursor-default focus:outline-none py-1 md:py-0"
              aria-expanded={openSection === "pages"}
            >
              <h4 className="font-serif font-bold text-dark-charcoal uppercase tracking-wider text-[11px]">
                Pages
              </h4>
              <ChevronDown
                className={`w-4 h-4 text-dark-charcoal/60 md:hidden transition-transform duration-200 ${
                  openSection === "pages" ? "rotate-180 text-muted-green" : ""
                }`}
              />
            </button>
            <ul
              className={`space-y-2 text-dark-charcoal/70 pt-2.5 md:pt-3 ${
                openSection === "pages" ? "block" : "hidden md:block"
              }`}
            >
              {pageLinks.map((link) => (
                <li key={link.href}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-dark-charcoal transition-colors block py-0.5 md:py-0"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="hover:text-dark-charcoal transition-colors block py-0.5 md:py-0">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* International Service Hubs Bar */}
        <div className="pt-6 border-t border-soft-sage/30">
          <RegionSelector variant="footer" />
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-6 border-t border-soft-sage/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-dark-charcoal/60">
          <div className="space-y-1 text-center sm:text-left">
            <p>
              &copy; 2026 The Inner Compass 23. All rights reserved. Non-clinical human emotional support.
            </p>
            <p className="text-[10px] text-dark-charcoal/50">
              Created by{" "}
              <a
                href="https://codeorbit.cloud"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-dark-charcoal/80 hover:text-muted-green underline transition-colors"
              >
                codeorbit.cloud
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/careers" className="hover:text-dark-charcoal font-medium">Careers</Link>
            <Link href="/test-payment" className="hover:text-dark-charcoal font-medium">₹1 Test Pay</Link>
            <Link href="/privacy" className="hover:text-dark-charcoal">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-dark-charcoal">Terms of Service</Link>
            <Link href="/support-for-children" className="hover:text-dark-charcoal">S.C.O.U.T (Children)</Link>
            <Link href="/contact" className="hover:text-dark-charcoal">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
