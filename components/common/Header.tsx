"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { navLinks } from "@/lib/data/navigation";
import { Button } from "@/components/ui/Button";
import { SearchBar } from "./SearchBar";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-primary/95 backdrop-blur-md border-b border-border shadow-lg"
            : "bg-primary/80 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center gap-4 sm:h-[72px]">
            <Link
              href="/"
              className="shrink-0 text-xl font-bold tracking-wider text-text-primary sm:text-2xl"
            >
              <span className="text-accent">LIT</span>
              <span className="text-text-secondary text-base font-semibold">
                {" "}
                MARKET
              </span>
            </Link>

            {/* Search — desktop */}
            <div className="hidden flex-1 lg:block">
              <SearchBar />
            </div>

            <nav className="ml-auto hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
              <Button href="/sell" size="sm">
                出品する
              </Button>
            </nav>

            <button
              type="button"
              className="ml-auto cursor-pointer p-2 text-text-primary lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="メニューを開く"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>

          {/* Search — mobile/tablet */}
          <div className="pb-3 lg:hidden">
            <SearchBar />
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
