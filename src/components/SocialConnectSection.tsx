import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

function YouTubeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function SpotifyIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

const channels = [
  {
    name: "YouTube Channel",
    handle: "The Inner Compass 23",
    description:
      "Watch guided emotional reflections, calming talks, and real-life perspective videos.",
    cta: "Watch on YouTube",
    href: SOCIAL_LINKS.youtube,
    icon: YouTubeIcon,
    iconBg: "bg-[#FF0000]/10 text-[#FF0000] border-[#FF0000]/20",
    hoverBorder: "hover:border-[#FF0000]/40",
    ctaColor: "text-[#CC0000]",
  },
  {
    name: "Spotify Podcast",
    handle: "Official Audio Show",
    description:
      "Listen to soothing episodes on loneliness, heartbreak recovery, and emotional peace anytime.",
    cta: "Listen on Spotify",
    href: SOCIAL_LINKS.spotify,
    icon: SpotifyIcon,
    iconBg: "bg-[#1DB954]/12 text-[#1DB954] border-[#1DB954]/25",
    hoverBorder: "hover:border-[#1DB954]/45",
    ctaColor: "text-[#15883E]",
  },
  {
    name: "Instagram",
    handle: "@theinnercompass23",
    description:
      "Daily gentle reminders, emotional wellness reels, and safe community updates.",
    cta: "Follow on Instagram",
    href: SOCIAL_LINKS.instagram,
    icon: InstagramIcon,
    iconBg: "bg-[#E1306C]/10 text-[#E1306C] border-[#E1306C]/20",
    hoverBorder: "hover:border-[#E1306C]/40",
    ctaColor: "text-[#C13584]",
  },
];

export default function SocialConnectSection() {
  return (
    <section className="py-12 sm:py-16 border-t border-soft-sage/30 bg-light-beige/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-soft-sage/40 text-[11px] font-semibold text-muted-green shadow-2xs">
            Watch • Listen • Follow
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-dark-charcoal">
            Connect With The Inner Compass 23
          </h2>
          <p className="text-xs sm:text-sm text-dark-charcoal/70 leading-relaxed">
            Explore our official YouTube videos, Spotify podcast episodes, and daily Instagram reflections whenever you need a calm space.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <a
                key={channel.name}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group rounded-3xl bg-white p-6 border border-soft-sage/40 ${channel.hoverBorder} shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${channel.iconBg}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-dark-charcoal/35 group-hover:text-dark-charcoal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div>
                    <h3 className="text-base font-serif font-bold text-dark-charcoal">
                      {channel.name}
                    </h3>
                    <p className="text-[11px] font-medium text-dark-charcoal/55">
                      {channel.handle}
                    </p>
                  </div>
                  <p className="text-xs text-dark-charcoal/75 leading-relaxed">
                    {channel.description}
                  </p>
                </div>

                <div className={`text-xs font-semibold inline-flex items-center gap-1 ${channel.ctaColor}`}>
                  <span>{channel.cta}</span>
                  <span aria-hidden="true">&rarr;</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
