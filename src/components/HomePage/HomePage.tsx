"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Code2,
  Server,
  Database,
  PencilRuler,
  ArrowRight,
  Sparkles,
} from "lucide-react";

/* ─── Data ─── */
const techStack = [
  {
    icon: Code2,
    number: "01",
    title: "Front-End",
    description:
      "Cinematic interfaces with high-performance reactivity.",
    tags: ["React", "Next.js", "TailwindCSS", "GSAP"],
  },
  {
    icon: Server,
    number: "02",
    title: "Back-End",
    description: "Robust logic and efficient server-side architecture.",
    tags: ["Node.js", "Express", "Python", "API Design"],
  },
  {
    icon: Database,
    number: "03",
    title: "Database",
    description: "Structured data ecosystems designed for scale.",
    tags: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    icon: PencilRuler,
    number: "04",
    title: "Design Hub",
    description: "Visual aesthetics meeting technical delivery.",
    tags: ["Figma", "Sketch", "UI/UX", "CI/CD"],
  },
];

const portfolioPreview = [
  {
    title: "Ghare Baire Luxury Dining",
    description: "Cinematic digital experience and reservation system for a premium restaurant.",
    image: "/restaurant-website.png",
  },
  {
    title: "Luxury E-commerce",
    description: "Headless CMS integration with 3D product renders.",
    image: "/luxury-ecommerce.png",
  },
];

export default function HomePage() {
  const containerRef = useScrollReveal();

  return (
    <div ref={containerRef} className="relative">
      {/* ──────── Ambient Particles ──────── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {[
          { w: 4, l: 12, t: 18, dur: 12, delay: 0.5 },
          { w: 3, l: 45, t: 72, dur: 15, delay: 2.1 },
          { w: 5, l: 78, t: 25, dur: 10, delay: 1.2 },
          { w: 2, l: 90, t: 55, dur: 17, delay: 3.5 },
          { w: 3, l: 30, t: 85, dur: 14, delay: 0.8 },
          { w: 4, l: 65, t: 40, dur: 11, delay: 2.8 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${p.w}px`,
              height: `${p.w}px`,
              left: `${p.l}%`,
              top: `${p.t}%`,
              background: i % 2 === 0 ? "var(--gold)" : "var(--teal)",
              animation: `particle-float ${p.dur}s linear infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* ─────────────────────────────────────
          HERO SECTION
         ───────────────────────────────────── */}
      <section className="relative mx-auto max-w-6xl px-6 pt-28 pb-16 md:pt-36 md:pb-24">
        {/* Status badge */}
        <div className="reveal mb-8 flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
          </span>
          <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-gold/80">
            Available for Elite Projects
          </span>
        </div>

        {/* Headline */}
        <div className="reveal" style={{ transitionDelay: "100ms" }}>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
            <span className="text-foreground">Designing</span>
            <br />
            <span className="text-foreground">Precision.</span>
            <br />
            <span className="gold-shimmer text-5xl font-extrabold md:text-7xl lg:text-8xl">
              Arnab Mondal
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className="reveal mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base"
          style={{ transitionDelay: "200ms" }}>
          Professional Full Stack Developer bridging the gap between
          sophisticated data architectures and cinematic user experiences.
        </p>

        {/* Hero Image */}
        <div
          className="reveal-scale relative mx-auto mt-12 max-w-sm overflow-hidden rounded-xl border border-border/40 md:mx-0"
          style={{ transitionDelay: "300ms" }}>
          <Image
            src="/arnab-portrait.png"
            alt="Arnab Mondal — Full Stack Developer"
            width={400}
            height={400}
            className="h-auto w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
            priority
          />
          {/* Name tag overlay */}
          <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-10">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold/80">
              ARNAB_MONDAL
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="reveal mt-8 flex flex-wrap gap-4" style={{ transitionDelay: "400ms" }}>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-gold/5 px-5 py-2.5 font-mono text-xs tracking-widest text-gold uppercase transition-all duration-300 hover:border-gold/60 hover:bg-gold/10 hover:shadow-[0_0_20px_oklch(0.78_0.12_85/0.15)]">
            <span>--init-contact</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 rounded-lg border border-border/40 px-5 py-2.5 font-mono text-xs tracking-widest text-muted-foreground uppercase transition-all duration-300 hover:border-teal/40 hover:text-teal">
            <span>view_portfolio</span>
            <Sparkles className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* ─────────────────────────────────────
          TECH STACK SECTION
         ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="reveal">
          <span className="mono-label">TECH_STACK.CONFIG</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Precision Tooling
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Curated technologies selected for performance, scalability, and
            impeccable user interaction.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {techStack.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`reveal glass-card group relative overflow-hidden rounded-xl p-6 transition-all duration-500 hover:border-gold/30 hover:shadow-[0_0_30px_oklch(0.78_0.12_85/0.08)]`}
                style={{ transitionDelay: `${i * 100}ms` }}>
                {/* Number badge */}
                <span className="absolute top-4 right-4 font-mono text-xs text-muted-foreground/50">
                  {item.number}
                </span>

                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal transition-all duration-300 group-hover:bg-teal/20 group-hover:shadow-[0_0_15px_oklch(0.60_0.12_185/0.3)]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────
          PORTFOLIO SNAPSHOT
         ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="reveal">
          <span className="mono-label">PORTFOLIO_SNAPSHOT</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Selected Craftsmanship
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            A collection of high-fidelity digital products where every pixel
            serves a purpose.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {portfolioPreview.map((project, i) => (
            <div
              key={project.title}
              className={`reveal glass-card group overflow-hidden rounded-xl transition-all duration-500 hover:border-gold/30`}
              style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gold">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.description}
                </p>
              </div>
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/50 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-8 text-center">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 font-mono text-sm tracking-wider text-gold transition-all duration-300 hover:gap-3">
            Explore All Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
