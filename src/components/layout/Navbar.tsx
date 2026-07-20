"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/site-content";
import { cn } from "@/lib/utils";

function Logo({ solid }: { solid: boolean }) {
  return (
    <a href="#" className="flex items-center gap-2.5" aria-label="NMRSK AI home">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#06B6D4" />
        <path
          d="M7 22V10l5 6 5-6 5 6 3-3.5"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="7" cy="10" r="2" fill="white" opacity="0.5" />
        <circle cx="25" cy="12.5" r="2" fill="white" opacity="0.5" />
      </svg>
      <span
        className={cn(
          "font-heading text-[19px] font-extrabold tracking-[-0.5px] transition-colors duration-300",
          solid ? "text-gray-900" : "text-white"
        )}
      >
        NMRSK<span className="ml-1 font-normal opacity-45">AI</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setSolid(latest > 80);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.href.slice(1));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-100 backdrop-blur-2xl transition-shadow duration-300",
        solid ? "bg-slate-50/92 shadow-[0_1px_2px_rgba(0,0,0,0.05)]" : "bg-transparent shadow-none"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        <Logo solid={solid} />

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "font-body text-[13px] font-medium transition-all duration-200 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-sm",
                solid ? "text-gray-900" : "text-white",
                active === link.href ? "opacity-100 !text-cyan-600" : "opacity-60"
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-lg bg-cyan-500 px-[22px] py-[9px] font-body text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-px hover:bg-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2"
          >
            Book a Call
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={cn(
            "flex items-center justify-center rounded-md p-1.5 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500",
            solid ? "text-gray-900" : "text-white"
          )}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden bg-slate-50 shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-2 py-2.5 font-body text-sm font-medium text-gray-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-center font-body text-sm font-semibold text-white hover:bg-cyan-600"
              >
                Book a Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-cyan-500"
        aria-hidden="true"
      />
    </nav>
  );
}
