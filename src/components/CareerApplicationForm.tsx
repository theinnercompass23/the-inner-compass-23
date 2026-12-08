"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2, Briefcase } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/constants";

const JOB_ROLES = [
  "Active Listener (1-on-1 Peer Support)",
  "Life Alchemist / Emotional Mentor",
  "Spiritual Cartographer / Purpose Guide",
  "S.C.O.U.T Child & Youth Confidence Mentor",
  "Workshop Facilitator (Growth Pathways)",
  "Community & Operations Coordinator",
  "Other Role",
];

const CAREER_EMAIL = "theinnercompass23.info@gmail.com";

export default function CareerApplicationForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedRole, setSelectedRole] = useState(JOB_ROLES[0]);
  const [customRole, setCustomRole] = useState("");
  const [location, setLocation] = useState("");
  const [languages, setLanguages] = useState("English, Hindi");
  const [experience, setExperience] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const effectiveRole =
    selectedRole === "Other Role" && customRole.trim()
      ? customRole.trim()
      : selectedRole;

  const buildApplicationMessage = () => {
    const lines = [
      "Hello The Inner Compass 23 Team,",
      "I am applying for a job opportunity at The Inner Compass 23.",
      "",
      `Job Role: ${effectiveRole}`,
      `Full Name: ${fullName.trim() || "Not provided"}`,
      `Email: ${email.trim() || "Not provided"}`,
      `Phone / WhatsApp: ${phone.trim() || "Not provided"}`,
    ];

    if (location.trim()) lines.push(`City / Country: ${location.trim()}`);
    if (languages.trim()) lines.push(`Languages: ${languages.trim()}`);
    if (experience.trim()) lines.push(`Experience / About Me: ${experience.trim()}`);

    lines.push("");
    lines.push("Please let me know the next steps for the application process.");
    return lines.join("\n");
  };

  const handleWhatsAppApply = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildApplicationMessage();
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setSubmittedNotice("Opening WhatsApp with your job application details...");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleEmailApply = () => {
    const subject = `Job Application: ${effectiveRole} - ${fullName.trim() || "Candidate"}`;
    const body = buildApplicationMessage();
    const mailtoUrl = `mailto:${CAREER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmittedNotice("Opening your email app with your application details...");
    window.location.href = mailtoUrl;
  };

  return (
    <form
      onSubmit={handleWhatsAppApply}
      className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-soft-sage/45 shadow-sm space-y-6"
    >
      <div className="space-y-1.5 border-b border-soft-sage/25 pb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-sage/25 text-xs font-semibold text-muted-green">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Job Application Form</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-dark-charcoal">
          Apply for a Role at The Inner Compass 23
        </h2>
        <p className="text-xs sm:text-sm text-dark-charcoal/70">
          Select the role you want to apply for and send your application directly on WhatsApp or Email.
        </p>
      </div>

      {/* Role Selection */}
      <div className="space-y-2.5">
        <label className="block text-xs font-semibold text-dark-charcoal uppercase tracking-wider">
          Which job role are you applying for? *
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {JOB_ROLES.map((role) => {
            const active = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={`text-left px-4 py-3 rounded-2xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? "bg-muted-green text-white border-muted-green shadow-xs"
                    : "bg-warm-white/80 text-dark-charcoal/85 border-soft-sage/45 hover:border-muted-green/60 hover:bg-white"
                }`}
              >
                <span>{role}</span>
                {active && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selectedRole === "Other Role" && (
          <input
            type="text"
            value={customRole}
            onChange={(e) => setCustomRole(e.target.value)}
            placeholder="Specify the role you are applying for..."
            required
            className="w-full px-4 py-3 rounded-2xl bg-warm-white/70 border border-soft-sage/50 focus:border-muted-green focus:outline-none text-xs sm:text-sm text-dark-charcoal"
          />
        )}
      </div>

      {/* Personal Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="career-name" className="block text-xs font-semibold text-dark-charcoal">
            Full Name *
          </label>
          <input
            id="career-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 rounded-2xl bg-warm-white/70 border border-soft-sage/50 focus:border-muted-green focus:outline-none text-xs sm:text-sm text-dark-charcoal"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="career-email" className="block text-xs font-semibold text-dark-charcoal">
            Email Address *
          </label>
          <input
            id="career-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-2xl bg-warm-white/70 border border-soft-sage/50 focus:border-muted-green focus:outline-none text-xs sm:text-sm text-dark-charcoal"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="career-phone" className="block text-xs font-semibold text-dark-charcoal">
            WhatsApp / Phone Number *
          </label>
          <input
            id="career-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full px-4 py-3 rounded-2xl bg-warm-white/70 border border-soft-sage/50 focus:border-muted-green focus:outline-none text-xs sm:text-sm text-dark-charcoal"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="career-location" className="block text-xs font-semibold text-dark-charcoal">
            City &amp; Country
          </label>
          <input
            id="career-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Delhi, India / Singapore / London"
            className="w-full px-4 py-3 rounded-2xl bg-warm-white/70 border border-soft-sage/50 focus:border-muted-green focus:outline-none text-xs sm:text-sm text-dark-charcoal"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="career-languages" className="block text-xs font-semibold text-dark-charcoal">
          Languages Spoken
        </label>
        <input
          id="career-languages"
          type="text"
          value={languages}
          onChange={(e) => setLanguages(e.target.value)}
          placeholder="English, Hindi, Hinglish..."
          className="w-full px-4 py-3 rounded-2xl bg-warm-white/70 border border-soft-sage/50 focus:border-muted-green focus:outline-none text-xs sm:text-sm text-dark-charcoal"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="career-experience" className="block text-xs font-semibold text-dark-charcoal">
          Your Experience / Why You Want to Join (or Resume / LinkedIn Link)
        </label>
        <textarea
          id="career-experience"
          rows={4}
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder="Share your background in active listening, mentoring, coaching, operations, or paste your LinkedIn / Google Drive resume link..."
          className="w-full px-4 py-3 rounded-2xl bg-warm-white/70 border border-soft-sage/50 focus:border-muted-green focus:outline-none text-xs sm:text-sm text-dark-charcoal resize-y"
        />
      </div>

      {submittedNotice && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{submittedNotice}</span>
        </div>
      )}

      {/* Submit Actions */}
      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" color="#FFFFFF" />
          <span>Apply via WhatsApp ({WHATSAPP_DISPLAY})</span>
        </button>

        <button
          type="button"
          onClick={handleEmailApply}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-dark-charcoal hover:bg-black text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
        >
          <Mail className="w-4 h-4 shrink-0" />
          <span>Send via Email</span>
          <Send className="w-3.5 h-3.5 opacity-80" />
        </button>
      </div>
    </form>
  );
}
