"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { CaseDetail } from "@/data/site-content";

type Props = {
  open: boolean;
  title: string;
  industry: string;
  detail?: CaseDetail;
  onClose: () => void;
};

export function DetailModal({ open, title, industry, detail, onClose }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && cardRef.current) {
        const focusables = cardRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    cardRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && detail && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.3, ease: "easeOut" }}
          onClick={onClose}
          className="fixed inset-0 z-200 flex items-center justify-center bg-black/60 p-5 backdrop-blur-lg md:p-10"
        >
          <motion.div
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            data-lenis-prevent
            initial={{ opacity: 0, y: reduced ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : 24 }}
            transition={{ duration: reduced ? 0 : 0.35, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-[960px] overflow-y-auto rounded-[20px] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.3)]"
          >
            <div className="grid min-h-[420px] grid-cols-1 md:grid-cols-2">
              <div className="relative min-h-[220px] overflow-hidden rounded-t-[20px] md:rounded-t-none md:rounded-l-[20px]">
                <Image
                  src={detail.img}
                  alt={title}
                  fill
                  sizes="(min-width: 768px) 480px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-black/5" />
                <div className="absolute top-4 left-4 rounded-[10px] border border-cyan-500/30 bg-cyan-500/20 px-3 py-1.5 font-body text-[10px] font-semibold tracking-wide text-cyan-400 uppercase backdrop-blur-md">
                  {industry}
                </div>
              </div>
              <div className="flex flex-col p-9">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <h2 className="m-0 font-heading text-[26px] leading-[1.15] font-extrabold tracking-[-0.5px] text-gray-900">
                    {title}
                  </h2>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close dialog"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <X size={14} strokeWidth={1.8} />
                  </button>
                </div>
                <div className="mb-3 font-body text-[11px] font-semibold tracking-[1px] text-cyan-600 uppercase">
                  Challenge
                </div>
                <p className="m-0 mb-5 font-body text-sm leading-[1.7] text-slate-500">{detail.challenge}</p>
                <div className="mb-3 font-body text-[11px] font-semibold tracking-[1px] text-cyan-600 uppercase">
                  Solution
                </div>
                <p className="m-0 mb-5 font-body text-sm leading-[1.7] text-slate-500">{detail.solution}</p>
                <div className="mb-3 font-body text-[11px] font-semibold tracking-[1px] text-cyan-600 uppercase">
                  Stack
                </div>
                <div className="mb-6 flex flex-wrap gap-1.5">
                  {detail.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-[10px] bg-slate-100 px-2.5 py-1 font-body text-[11px] font-medium text-slate-500"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex gap-5 border-t border-black/6 pt-5">
                  {detail.results.map((r) => (
                    <div key={r.label}>
                      <div className="font-heading text-2xl font-extrabold text-gray-900">{r.val}</div>
                      <div className="mt-1 font-body text-[11px] text-slate-400">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
