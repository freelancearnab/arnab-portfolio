"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, Phone, MessageCircle, ArrowRight } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/917863976683";
const LINKEDIN_URL = "https://www.linkedin.com/in/arnab-mondal-0255a3331?utm_source=share_via&utm_content=profile&utm_medium=member_android";
const GITHUB_URL = "https://share.google/T8dfAbD9691fQZuzV";

/* Inline SVG icons for brand logos */
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
);

export default function ContactPage() {
  const containerRef = useScrollReveal();

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-28 pb-16 md:pt-36">
        <div className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/5 px-4 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
          </span>
          <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-teal">Open for Collaborations</span>
        </div>

        <h1 className="reveal mt-4 text-4xl font-bold leading-[1.1] md:text-6xl" style={{ transitionDelay: "100ms" }}>
          Let&apos;s Build<br />Something <span className="italic text-gold">Great</span><br />Together
        </h1>
        <p className="reveal mt-6 max-w-lg text-sm text-muted-foreground md:text-base" style={{ transitionDelay: "200ms" }}>
          Architecting digital experiences where high-end craftsmanship meets technical precision. Reach out to discuss your next elite project.
        </p>
      </section>

      {/* Contact Cards */}
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="reveal glass-card rounded-xl p-6" style={{ transitionDelay: "300ms" }}>
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-mono text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground">Email Address</span>
              <a href="mailto:arnabmondal98285@gmail.com" className="text-sm text-foreground transition-colors hover:text-gold">arnabmondal98285@gmail.com</a>
            </div>
          </div>
        </div>

        <div className="reveal glass-card mt-4 rounded-xl p-6" style={{ transitionDelay: "400ms" }}>
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-mono text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground">Phone Number</span>
              <a href="tel:+917863976683" className="text-sm text-foreground transition-colors hover:text-gold">+91 7863976683</a>
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Image */}
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="reveal relative overflow-hidden rounded-xl border border-border/40" style={{ transitionDelay: "500ms" }}>
          <div className="relative aspect-video max-h-[300px]">
            <Image src="/workspace-setup.png" alt="Workspace" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-dark-bg/30 to-transparent" />
          </div>
          <div className="absolute bottom-4 left-4">
            <span className="font-mono text-xs tracking-wider text-teal/80">--status: &quot;available&quot;</span>
          </div>
        </div>
      </section>

      {/* CTA Buttons */}
      <section className="mx-auto max-w-6xl px-6 pb-16 space-y-4">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
          className="reveal group flex items-center justify-between rounded-xl border border-teal/30 bg-teal/5 px-6 py-4 transition-all duration-300 hover:border-teal/60 hover:bg-teal/10 hover:shadow-[0_0_25px_oklch(0.60_0.12_185/0.12)]"
          style={{ transitionDelay: "600ms" }}>
          <div className="flex items-center gap-3">
            <MessageCircle className="h-5 w-5 text-teal" />
            <span className="text-sm font-medium text-foreground">Chat on WhatsApp</span>
          </div>
          <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
        </a>

        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
          className="reveal group flex items-center justify-between rounded-xl border border-gold/30 bg-gold/5 px-6 py-4 transition-all duration-300 hover:border-gold/60 hover:bg-gold/10 hover:shadow-[0_0_25px_oklch(0.78_0.12_85/0.12)]"
          style={{ transitionDelay: "700ms" }}>
          <div className="flex items-center gap-3">
            <LinkedInIcon className="h-5 w-5 text-gold" />
            <span className="text-sm font-medium text-foreground">Connect on LinkedIn</span>
          </div>
          <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
        </a>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-6 pb-24 md:pb-12">
        <div className="reveal border-t border-border/30 pt-8">
          <h3 className="text-lg font-semibold text-gold">Arnab Mondal</h3>
          <p className="mt-1 font-mono text-xs text-muted-foreground">© 2024 Arnab Mondal. Engineered for Precision.</p>
          <div className="mt-4 flex gap-6">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-gold">
              <GitHubIcon className="h-3.5 w-3.5" /> GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-gold">
              <LinkedInIcon className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-gold">
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
