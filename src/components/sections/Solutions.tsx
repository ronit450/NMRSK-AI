"use client";

import { useState } from "react";
import { solutionCards } from "@/data/site-content";
import { CapabilityCard } from "@/components/ui/CapabilityCard";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { DetailModal } from "@/components/ui/DetailModal";

export function Solutions() {
  const [active, setActive] = useState<number | null>(null);
  const activeSol = active !== null ? solutionCards[active] : null;

  return (
    <div id="solutions">
      <Reveal className="mx-auto max-w-5xl px-6 pt-20 pb-10 md:px-10">
        <div className="mb-4 font-body text-xs font-semibold tracking-[2px] text-cyan-600 uppercase">
          What We Build
        </div>
        <h2 className="m-0 font-heading text-[clamp(32px,4.5vw,52px)] leading-[1.1] font-extrabold tracking-[-1.5px] text-gray-900">
          Computer Vision Systems
          <br />
          <span className="text-slate-400">for every industry.</span>
        </h2>
        <p className="mt-5 max-w-[540px] font-body text-[17px] leading-relaxed text-slate-500">
          We design, build, and deploy production-ready AI systems that transform how
          organizations see, understand, and act on visual information.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="mx-auto max-w-5xl px-6 pt-5 pb-20 md:px-10">
        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutionCards.map((sol, i) => (
            <StaggerItem key={sol.title} className="h-full">
              <button
                type="button"
                onClick={() => sol.details && setActive(i)}
                aria-haspopup={sol.details ? "dialog" : undefined}
                className="block h-full w-full cursor-pointer rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
              >
                <CapabilityCard
                  title={sol.title}
                  sub={sol.sub}
                  image={sol.img}
                  tags={sol.tags}
                  aspect="video"
                />
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>
      <DetailModal
        open={active !== null}
        title={activeSol?.title ?? ""}
        industry={activeSol?.category ?? ""}
        detail={activeSol?.details}
        onClose={() => setActive(null)}
      />
    </div>
  );
}
