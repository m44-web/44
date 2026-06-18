"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/lib/data/navigation";
import { Button } from "@/components/ui/Button";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-72 border-l border-border bg-primary"
          >
            <div className="flex items-center justify-between border-b border-border p-4">
              <span className="text-lg font-bold text-text-primary">
                <span className="text-accent">LIT</span> MARKET
              </span>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer p-2 text-text-secondary hover:text-text-primary"
                aria-label="メニューを閉じる"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-2 p-4">
              <Link
                href="/items"
                onClick={onClose}
                className="rounded-lg px-4 py-3 text-text-secondary transition-colors hover:bg-sub-bg hover:text-accent"
              >
                さがす
              </Link>
              {navLinks
                .filter((l) => l.href !== "/items")
                .map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="rounded-lg px-4 py-3 text-text-secondary transition-colors hover:bg-sub-bg hover:text-accent"
                  >
                    {link.label}
                  </Link>
                ))}
              <Link
                href="/contact"
                onClick={onClose}
                className="rounded-lg px-4 py-3 text-text-secondary transition-colors hover:bg-sub-bg hover:text-accent"
              >
                お問い合わせ
              </Link>
              <div className="mt-4 border-t border-border pt-4">
                <Button href="/sell" className="w-full" onClick={onClose}>
                  出品する
                </Button>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
