"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { heroScenes } from "@/data/site-content";

function Sparkline({ data, width, height, color }: { data: number[]; width: number; height: number; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * height}`)
    .join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block">
      <polyline points={points} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SceneIcon({ d, size, color }: { d: string; size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d={d} stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Hero() {
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setScene((s) => (s + 1) % heroScenes.length), 5000);
    return () => clearTimeout(id);
  }, [scene]);

  const sc = heroScenes[scene];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#080e1a]">
      {/* BG images, cross-fading */}
      {heroScenes.map((s, i) => (
        <Image
          key={s.tab}
          src={s.img}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className="absolute inset-0 object-cover"
          style={{
            opacity: scene === i ? 1 : 0,
            transform: `scale(${scene === i ? 1.02 : 1.06})`,
            transition: "opacity 1.2s ease-in-out, transform 8s ease-out",
          }}
        />
      ))}

      {/* Gradient overlays */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: "linear-gradient(to right, rgba(8,14,26,0.9) 0%, rgba(8,14,26,0.72) 35%, rgba(8,14,26,0.3) 60%, rgba(8,14,26,0.15) 100%)" }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[35%]"
        style={{ background: "linear-gradient(to top, rgba(8,14,26,0.95), transparent)" }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[15%]"
        style={{ background: "linear-gradient(to bottom, rgba(8,14,26,0.5), transparent)" }}
      />

      {/* Content grid */}
      <div className="relative z-[3] mx-auto flex min-h-screen max-w-[1340px] items-center px-6 pt-[100px] pb-[120px] sm:px-12">
        {/* LEFT column */}
        <div className="max-w-[560px] flex-[0_0_50%]">
          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-500/12 bg-cyan-500/6 px-3.5 py-[5px]">
            <div
              className="h-1.5 w-1.5 rounded-full bg-cyan-500"
              style={{ animation: "pulse-ring 3s ease-in-out infinite" }}
            />
            <span className="font-body text-[11px] font-medium tracking-wide text-cyan-500/70 uppercase">
              Vision Intelligence Platform
            </span>
          </div>

          {/* Headline (replays on scene change) */}
          <div key={`hl-${scene}`} style={{ animation: "hero-fade-up 0.8s ease-out" }}>
            <h1 className="m-0 font-heading text-[clamp(40px,4.5vw,68px)] leading-[1.04] font-extrabold tracking-[-2.5px] text-white">
              {sc.headline[0]}
              <br />
              {sc.headline[1]}
            </h1>
            <p className="mt-2.5 font-heading text-[clamp(18px,1.8vw,26px)] leading-[1.25] font-light tracking-[0.3px] text-cyan-500">
              {sc.sub}
            </p>
          </div>

          {/* Desc */}
          <p
            key={`ds-${scene}`}
            className="mt-7 max-w-[420px] font-body text-[15px] leading-[1.7] text-white/35"
            style={{ animation: "hero-fade-up 0.8s ease-out 0.1s both" }}
          >
            {sc.desc}
          </p>

          {/* CTA */}
          <div className="mt-9">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-[14px] font-heading text-sm font-semibold text-white shadow-[0_4px_20px_rgba(6,182,212,0.25)] transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-cyan-600"
            >
              Book a Demo
              <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* RIGHT column — stat card */}
        <div className="flex flex-1 justify-end">
          <div
            key={`cd-${scene}`}
            className="w-[300px] rounded-[20px] border border-white/10 bg-[rgba(10,18,36,0.45)] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.4)] backdrop-blur-xl"
            style={{ animation: "hero-fade-up 0.6s ease-out 0.2s both" }}
          >
            {/* Icon + title */}
            <div className="mb-1 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10">
                <SceneIcon d={sc.icon} size={16} color="#06B6D4" />
              </div>
              <span className="font-body text-[13px] font-medium text-white/60">{sc.card.title}</span>
            </div>

            {/* Value + sparkline */}
            <div className="mt-2 flex items-end justify-between">
              <div className="font-heading text-[42px] leading-none font-extrabold text-white">{sc.card.value}</div>
              <Sparkline data={sc.card.spark} width={100} height={36} color="#22c55e" />
            </div>

            <div className="my-4 h-px bg-white/6" />

            {/* Confidence */}
            <div>
              <div className="mb-1.5 font-body text-xs text-white/40">Model Confidence</div>
              <div className="flex items-center gap-2.5">
                <span className="font-heading text-2xl font-bold text-white">{sc.card.confidence}</span>
                <span className="rounded bg-green-500/10 px-1.5 py-0.5 font-body text-[11px] font-medium text-green-500">
                  {sc.card.delta}
                </span>
                <div className="ml-auto">
                  <Sparkline data={[...sc.card.spark].reverse()} width={60} height={20} color="#22c55e" />
                </div>
              </div>
            </div>

            <div className="my-3.5 h-px bg-white/6" />

            {/* Stat rows */}
            {sc.card.rows.map((r) => (
              <div key={r.label} className="flex items-center justify-between py-1.5">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ background: r.color }} />
                  <span className="font-body text-[13px] text-white/60">{r.label}</span>
                </div>
                <span className="font-heading text-sm font-semibold text-white">{r.value}</span>
              </div>
            ))}

            {/* Legend */}
            <div className="mt-3.5 flex gap-3 border-t border-white/6 pt-3">
              {sc.card.legend.map((lg) => (
                <div key={lg.label} className="flex items-center gap-1">
                  {lg.dash ? (
                    <div className="h-2.5 w-2.5 rounded-sm border-[1.5px] border-dashed" style={{ borderColor: lg.color }} />
                  ) : (
                    <div className="h-2 w-2 rounded-full" style={{ background: lg.color }} />
                  )}
                  <span className="font-body text-[10px] text-white/35">{lg.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="absolute inset-x-0 bottom-0 z-[5] hidden justify-center pb-5 md:flex">
        <div className="flex gap-0 rounded-2xl border border-white/6 bg-[rgba(10,18,36,0.65)] p-1 backdrop-blur-lg">
          {heroScenes.map((s, i) => (
            <button
              key={s.tab}
              type="button"
              onClick={() => setScene(i)}
              className="flex items-center gap-2 rounded-xl px-5 py-2.5 transition-all duration-300"
              style={{
                background: scene === i ? "rgba(6,182,212,0.15)" : "transparent",
                borderBottom: scene === i ? "2px solid #06B6D4" : "2px solid transparent",
              }}
            >
              <SceneIcon d={s.icon} size={16} color={scene === i ? "#06B6D4" : "white"} />
              <span
                className="font-body text-xs font-medium whitespace-nowrap transition-colors duration-300"
                style={{ color: scene === i ? "white" : "rgba(255,255,255,0.4)" }}
              >
                {s.tab}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right dot indicators */}
      <div className="absolute top-1/2 right-10 z-[5] hidden -translate-y-1/2 flex-col gap-2.5 lg:flex">
        {heroScenes.map((s, i) => (
          <button
            key={s.tab}
            type="button"
            aria-label={`Show ${s.tab} scene`}
            onClick={() => setScene(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: scene === i ? 10 : 6,
              height: scene === i ? 10 : 6,
              background: scene === i ? "#06B6D4" : "rgba(255,255,255,0.2)",
              boxShadow: scene === i ? "0 0 12px rgba(6,182,212,0.4)" : "none",
            }}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-20 left-12 z-[5] hidden items-center gap-3 opacity-60 sm:flex">
        <div className="flex h-[38px] w-6 justify-center rounded-xl border-[1.5px] border-white/20 pt-2">
          <div className="h-2 w-[3px] rounded-sm bg-white/40" style={{ animation: "scroll-bounce 2s ease-in-out infinite" }} />
        </div>
        <span className="font-body text-[11px] tracking-wide text-white/25">Scroll to explore</span>
        <div className="h-px w-10 bg-white/10" />
      </div>

      {/* Scan line */}
      <div
        className="pointer-events-none absolute inset-x-0 z-[4] h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.2) 20%, rgba(6,182,212,0.4) 50%, rgba(6,182,212,0.2) 80%, transparent)",
          animation: "scan-line 6s linear infinite",
        }}
      />
    </div>
  );
}
