"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MonitorSmartphone } from "lucide-react";
import Image from "next/image";

const PortfolioHeader = () => {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" },
  ] as const;

  return (
    <header
      className="fixed right-0 left-0 z-50 border-b border-border/50 bg-dark-bg/80 backdrop-blur-xl"
      aria-label="portfolio-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gold/10 text-gold transition-all duration-300 group-hover:bg-gold/20 group-hover:shadow-[0_0_15px_oklch(0.78_0.12_85/0.3)]">
            <MonitorSmartphone className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            <span className="text-gold">Data and Design</span>{" "}
            <span className="text-foreground">Hub</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`relative font-mono text-xs tracking-widest uppercase transition-all duration-300 ${
                  isActive
                    ? "text-gold"
                    : "text-muted-foreground hover:text-foreground"
                }`}>
                {label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-gold rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Avatar (desktop only) */}
        <div className="hidden md:block">
          <div className="h-9 w-9 overflow-hidden rounded-full border border-border/50 transition-all duration-300 hover:border-gold/50 hover:shadow-[0_0_15px_oklch(0.78_0.12_85/0.2)]">
            <Image
              src="/arnab-portrait.png"
              alt="Arnab Mondal"
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default PortfolioHeader;
