"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, IDENTITY as DEFAULT_IDENTITY, IdentityData } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ identity = DEFAULT_IDENTITY }: { identity?: IdentityData }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav
        aria-label="Main navigation"
        className={`w-full transition-colors duration-300 ${
          scrolled
            ? "bg-[var(--nav-bg)]/85 backdrop-blur-xl border-b border-[var(--border)]"
            : "nav-dark border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand / Name */}
          <a href="#about" className="flex flex-col leading-none group shrink-0">
            <span className="font-bold text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
              {identity.name}
            </span>
            <span className="mt-1 text-[9px] font-mono tracking-[0.2em] text-[var(--text-tertiary)] uppercase">
              Backend Architect
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[10px] font-mono tracking-[0.2em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors uppercase"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Action & theme */}
          <div className="hidden sm:flex items-center gap-5 shrink-0">
            <ThemeToggle />
            <a
              href="#contact"
              className="pb-1 border-b border-[var(--accent)]/50 text-[var(--accent)] hover:border-[var(--accent)] text-[10px] font-mono tracking-[0.2em] uppercase transition-colors duration-200"
            >
              Contact
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex sm:hidden items-center gap-1">
            <ThemeToggle />
            <button
              style={{ touchAction: "manipulation" }}
              className="min-h-[44px] min-w-[44px] flex flex-col justify-center items-center gap-1.5 p-2 focus:outline-none cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-[var(--text-primary)]"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-px bg-[var(--text-primary)]"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-[var(--text-primary)]"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 inset-x-0 bg-[var(--background)]/95 backdrop-blur-2xl border-b border-[var(--border)] px-6 py-6 md:hidden"
          >
            <ul className="space-y-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm font-mono tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors uppercase"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-[var(--border)]">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-block py-1 border-b border-[var(--accent)]/60 text-[var(--accent)] font-mono text-xs uppercase tracking-[0.18em]"
                >
                  Contact Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
