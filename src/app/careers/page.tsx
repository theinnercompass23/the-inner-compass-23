import type { Metadata } from "next";
import { Briefcase, Mail, HeartHandshake, Globe, Clock, ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import CareerApplicationForm from "@/components/CareerApplicationForm";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Careers — Join The Inner Compass 23 Team | Apply Now",
  description:
    "Explore career opportunities at The Inner Compass 23. Apply for Active Listener, Life Alchemist, S.C.O.U.T Youth Mentor, Workshop Facilitator, or Operations roles via form, email, or WhatsApp.",
  alternates: {
    canonical: "https://www.theinnercompass23.com/careers",
  },
  openGraph: {
    title: "Careers — The Inner Compass 23",
    description:
      "Apply to join The Inner Compass 23 as an Active Listener, Mentor, Facilitator, or Coordinator via our application form, email, or WhatsApp.",
    url: "https://www.theinnercompass23.com/careers",
    type: "website",
  },
};

const CAREER_EMAIL = "theinnercompass23.info@gmail.com";

export default function CareersPage() {
  const directJobWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello The Inner Compass 23 Team, I am applying for a job opportunity at The Inner Compass 23. Please share the next steps."
  )}`;

  return (
    <div className="bg-warm-white text-dark-charcoal min-h-screen py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-soft-sage/25 border border-soft-sage/40 text-xs font-semibold text-muted-green">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Careers &amp; Opportunities</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-dark-charcoal tracking-tight">
            Build Meaningful Human Connection With Us
          </h1>
          <p className="text-xs sm:text-sm text-dark-charcoal/75 leading-relaxed">
            Join The Inner Compass 23 as an empathetic Active Listener, Life Alchemist, S.C.O.U.T Child &amp; Youth Mentor, Workshop Facilitator, or Operations Coordinator. Work remotely from anywhere across flexible timezones.
          </p>
        </div>

        {/* Direct Email & WhatsApp Apply Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Email Card */}
          <div className="rounded-3xl bg-white border border-soft-sage/45 p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-full bg-soft-sage/25 text-muted-green flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif font-bold text-dark-charcoal">
                Apply via Official Email
              </h2>
              <p className="text-xs text-dark-charcoal/70 leading-relaxed">
                Send your CV/resume and a short note mentioning the role you are applying for to our recruitment inbox:
              </p>
              <p className="text-sm font-bold text-dark-charcoal select-all">
                {CAREER_EMAIL}
              </p>
            </div>
            <div>
              <a
                href={`mailto:${CAREER_EMAIL}?subject=${encodeURIComponent(
                  "Job Application - The Inner Compass 23"
                )}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dark-charcoal hover:bg-black text-white text-xs font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Your Resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Direct WhatsApp Card */}
          <div className="rounded-3xl bg-gradient-to-br from-emerald-50/70 via-white to-soft-sage/20 border-2 border-[#25D366]/35 p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs">
                <WhatsAppIcon className="w-5 h-5" color="#FFFFFF" />
              </div>
              <h2 className="text-lg font-serif font-bold text-dark-charcoal">
                Direct WhatsApp Job Application
              </h2>
              <p className="text-xs text-dark-charcoal/75 leading-relaxed">
                Prefer a faster response? Message our team directly on WhatsApp saying you are applying for a job role:
              </p>
              <p className="text-sm font-bold text-dark-charcoal">
                WhatsApp: {WHATSAPP_DISPLAY}
              </p>
            </div>
            <div>
              <a
                href={directJobWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" color="#FFFFFF" />
                <span>Message on WhatsApp to Apply</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Application Form */}
        <CareerApplicationForm />

        {/* Why Work With Us Strip */}
        <div className="rounded-3xl bg-light-beige/60 border border-soft-sage/40 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div className="space-y-1.5">
            <h3 className="font-semibold text-sm text-dark-charcoal flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-green" />
              <span>100% Remote Flexibility</span>
            </h3>
            <p className="text-dark-charcoal/75 leading-relaxed">
              Work from anywhere in India or worldwide with flexible online scheduling across global timezones.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-sm text-dark-charcoal flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-muted-green" />
              <span>Purpose-Driven Impact</span>
            </h3>
            <p className="text-dark-charcoal/75 leading-relaxed">
              Help adults, teenagers, and children feel heard, build confidence, and overcome loneliness every day.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-sm text-dark-charcoal flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-green" />
              <span>Quick Onboarding</span>
            </h3>
            <p className="text-dark-charcoal/75 leading-relaxed">
              Submit the form above to send your details straight to our hiring coordinator on WhatsApp or Email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
