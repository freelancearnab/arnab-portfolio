"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ExternalLink, Eye } from "lucide-react";

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
);

const projects = [
  {
    title: "Ghare Baire Luxury Dining",
    description: "Cinematic full-stack website with a WhatsApp-integrated reservation system, structured menu showcase, and premium dark theme.",
    image: "/restaurant-website.png",
    tags: ["Next.js", "Tailwind", "Node.js"],
    color: "gold" as const,
  },
  {
    title: "LuxeCommerce",
    description: "High-end retail experience for premium watch brands.",
    image: "/luxury-ecommerce.png",
    tags: ["Next.js", "Stripe"],
    stack: '--stack: ["Next.js", "Stripe"]',
    color: "teal" as const,
  },
  {
    title: "Neural Canvas",
    description: "AI-driven design tool using custom LLM pipelines.",
    image: "/neural-canvas.png",
    tags: ["Python", "LLM"],
    hasViewRepo: true,
    isPrivate: true,
    color: "gold" as const,
  },
];

export default function PortfolioPage() {
  const containerRef = useScrollReveal();

  return (
    <div ref={containerRef}>
      <section className="mx-auto max-w-6xl px-6 pt-28 pb-16 md:pt-36">
        <span className="reveal mono-label">ARCHITECT OF CODE & AESTHETICS</span>
        <h1 className="reveal mt-6 text-4xl font-bold leading-[1.1] md:text-6xl" style={{ transitionDelay: "100ms" }}>
          Engineering <span className="gold-shimmer">Precision</span>,<br />
          Designing <span className="italic text-gold">Experiences</span>.
        </h1>
        <p className="reveal mt-6 max-w-lg text-sm text-muted-foreground md:text-base" style={{ transitionDelay: "200ms" }}>
          Full-stack developer and UI designer focused on cinematic digital environments and high-performance data architectures.
        </p>
        <a href="/contact" className="reveal group mt-8 inline-flex items-center gap-2 rounded-lg border border-gold/40 px-5 py-2.5 font-mono text-xs tracking-widest text-gold uppercase transition-all duration-300 hover:border-gold/70 hover:bg-gold/10" style={{ transitionDelay: "300ms" }}>
          --init-contact
        </a>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
        <span className="reveal mono-label">PORTFOLIO.EXE</span>
        <h2 className="reveal mt-3 text-3xl font-bold md:text-4xl">Selected Works</h2>

        <div className="mt-10 space-y-10">
          {projects.map((p, i) => (
            <article key={p.title} className={`reveal glass-card group overflow-hidden rounded-xl transition-all duration-500 hover:border-gold/30`} style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="p-6 pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className={`text-xl font-semibold ${p.color === "gold" ? "text-gold" : "text-teal"}`}>{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                  </div>
                  <div className="hidden gap-2 sm:flex">
                    {p.tags.map(t => <span key={t} className={`tech-tag ${p.color === "gold" ? "!text-gold !border-gold/30" : ""}`}>{t}</span>)}
                  </div>
                </div>
                {p.stack && <p className="mt-3 font-mono text-xs text-muted-foreground/60">{p.stack}</p>}
              </div>
              <div className="relative mx-6 mb-6 overflow-hidden rounded-lg aspect-video">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent" />
              </div>
              {p.hasViewRepo && (
                <div className="flex items-center gap-4 border-t border-border/30 px-6 py-4">
                  <a href="https://share.google/T8dfAbD9691fQZuzV" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border/50 px-4 py-2 font-mono text-xs tracking-wider text-foreground transition-all duration-300 hover:border-gold/40 hover:text-gold">
                    <Eye className="h-3.5 w-3.5" /> VIEW REPO
                  </a>
                  {p.isPrivate && <span className="font-mono text-[0.65rem] text-muted-foreground/40">{"// private_data_access"}</span>}
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="reveal mt-12 glass-card rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold">Explore the Source</h3>
          <a href="https://share.google/T8dfAbD9691fQZuzV" target="_blank" rel="noopener noreferrer" className="group mt-4 inline-flex items-center gap-3 rounded-lg border border-teal/30 bg-teal/5 px-6 py-3 font-mono text-sm tracking-widest text-teal uppercase transition-all duration-300 hover:border-teal/60 hover:bg-teal/10">
            <GitHubIcon className="h-5 w-5" /> GITHUB.COM/ARNAB-MONDAL <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </div>
  );
}
