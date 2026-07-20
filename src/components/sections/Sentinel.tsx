"use client";

import { useState } from "react";
import { sentinelCards, sentinelStats } from "@/data/site-content";
import { CapabilityCard } from "@/components/ui/CapabilityCard";
import { Reveal } from "@/components/ui/Reveal";
import { DetailModal } from "@/components/ui/DetailModal";

export function Sentinel() {
  const [active, setActive] = useState<number | null>(null);
  const activeCard = active !== null ? sentinelCards[active] : null;

  return (
    <div id="sentinel" className="bg-navy px-6 py-24 md:px-10">
      <Reveal delay={0.1} className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3.5 py-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
            <span className="font-body text-[11px] font-semibold tracking-wide text-cyan-400 uppercase">
              Satellite Intelligence
            </span>
          </div>
          <h2 className="m-0 mb-4 font-heading text-[clamp(32px,4vw,52px)] leading-[1.08] font-extrabold tracking-[-1.5px] text-white">
            Sentinel-1 & Sentinel-2
            <br />
            <span className="text-white/30">AI Analytics</span>
          </h2>
          <p className="mx-auto max-w-[640px] font-heading text-lg leading-relaxed font-light text-white/40">
            We build production CV pipelines on ESA Sentinel satellite imagery — from change
            detection and damage assessment to land cover classification and infrastructure
            mapping.
          </p>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sentinelCards.map((card, i) => (
            <button
              key={card.name}
              type="button"
              onClick={() => card.details && setActive(i)}
              aria-haspopup={card.details ? "dialog" : undefined}
              className="block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <CapabilityCard
                title={card.name}
                sub={card.sub}
                image={card.img}
                aspect="square"
                dark
              />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {sentinelStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/5 bg-white/2 p-5 text-center"
            >
              <div className="font-heading text-[28px] font-extrabold text-cyan-500">
                {stat.value}
              </div>
              <div className="mt-1.5 font-body text-[11px] leading-snug text-white/30">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <DetailModal
        open={active !== null}
        title={activeCard?.name ?? ""}
        industry={activeCard?.industry ?? ""}
        detail={activeCard?.details}
        onClose={() => setActive(null)}
      />
    </div>
  );
}
