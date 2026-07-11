"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/constants";

export default function Nav() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    nav.tabs.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-base/90 backdrop-blur-md border-b border-border"
          : ""
      }`}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-1.5 py-3 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-bad/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-good/70" />
        </div>

        <div className="hidden sm:flex items-center gap-1 overflow-x-auto no-scrollbar">
          {nav.tabs.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className={`relative shrink-0 px-3.5 py-3 text-xs font-mono transition-colors ${
                active === tab.id ? "text-ink" : "text-dim hover:text-muted"
              }`}
            >
              {tab.label}
              {active === tab.id && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute left-2 right-2 bottom-0 h-[2px] bg-indigo"
                />
              )}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="sm:hidden p-2 -mr-2 text-muted hover:text-ink transition-colors"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="sm:hidden overflow-hidden border-t border-border"
          >
            <div className="flex flex-col px-4 py-2">
              {nav.tabs.map((tab) => (
                <a
                  key={tab.id}
                  href={`#${tab.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3 text-sm font-mono border-b border-border/60 last:border-0 ${
                    active === tab.id ? "text-indigo" : "text-muted"
                  }`}
                >
                  {tab.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
