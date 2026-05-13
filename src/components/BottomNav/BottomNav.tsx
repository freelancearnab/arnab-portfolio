"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid3X3, AtSign } from "lucide-react";

const navItems = [
  { href: "/", label: "HOME", icon: Home },
  { href: "/portfolio", label: "PORTFOLIO", icon: Grid3X3 },
  { href: "/contact", label: "CONTACT", icon: AtSign },
] as const;

const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav
      className="fixed right-0 bottom-0 left-0 z-50 border-t border-border bg-dark-bg/90 backdrop-blur-xl md:hidden"
      aria-label="mobile-navigation">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`bottom-nav-item relative flex flex-col items-center gap-0.5 px-4 py-1.5 text-xs font-medium tracking-widest transition-all duration-300 ${
                isActive
                  ? "active text-gold"
                  : "text-muted-foreground hover:text-foreground"
              }`}>
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="font-mono text-[0.6rem]">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
