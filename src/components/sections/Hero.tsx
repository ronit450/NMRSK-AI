import Image from "next/image";
import { heroStats } from "@/data/site-content";
import { Counter } from "@/components/ui/Counter";
import { WordReveal } from "@/components/ui/WordReveal";
import { Magnetic } from "@/components/ui/Magnetic";

export function Hero() {
  return (
    <div className="relative w-full overflow-hidden bg-navy">
      <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-22 pb-10">
        <div className="relative overflow-hidden rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
          <Image
            src="/images/hero-collage.png"
            alt="NMRSK AI — computer vision detection collage"
            width={1536}
            height={1024}
            priority
            sizes="100vw"
            className="block h-auto w-full"
          />

          {/* scan line */}
          <div
            className="pointer-events-none absolute inset-x-0 z-10 h-0.5"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(6,182,212,0.5) 20%, rgba(6,182,212,0.8) 50%, rgba(6,182,212,0.5) 80%, transparent)",
              animation: "scan-line 4s linear infinite",
            }}
          />

          {/* bounding boxes */}
          <div
            className="pointer-events-none absolute top-[6%] left-[8%] h-[14%] w-[10%] rounded-sm border-[1.5px]"
            style={{ animation: "bbox-pulse 3s ease-in-out infinite" }}
          />
          <div
            className="pointer-events-none absolute top-[4%] left-[42%] h-[12%] w-[8%] rounded-sm border-[1.5px]"
            style={{ animation: "bbox-pulse 3s ease-in-out 0.8s infinite" }}
          />
          <div
            className="pointer-events-none absolute top-[70%] left-[38%] h-[10%] w-[8%] rounded-sm border-[1.5px]"
            style={{ animation: "bbox-pulse 2.5s ease-in-out 0.4s infinite" }}
          />

          {/* detection dots */}
          {[
            { top: "12%", left: "55%", size: 8, delay: "0s", dur: "2s" },
            { top: "8%", left: "75%", size: 8, delay: "1s", dur: "2s" },
            { top: "74%", left: "72%", size: 6, delay: "0.5s", dur: "2.5s" },
            { top: "78%", left: "82%", size: 6, delay: "1.5s", dur: "2.5s" },
          ].map((d, i) => (
            <div
              key={i}
              className="pointer-events-none absolute rounded-full bg-cyan-500"
              style={{ top: d.top, left: d.left, width: d.size, height: d.size }}
            >
              <div
                className="absolute inset-0 rounded-full bg-cyan-500"
                style={{ animation: `dot-ping ${d.dur} ease-out ${d.delay} infinite` }}
              />
            </div>
          ))}

          {/* sweep highlights */}
          <div
            className="pointer-events-none absolute top-[38%] left-0 h-[25%] w-[15%]"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(6,182,212,0.08), transparent)",
              animation: "sweep-right 6s linear infinite",
            }}
          />
          <div
            className="pointer-events-none absolute top-[66%] left-0 h-[22%] w-[15%]"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(6,182,212,0.06), transparent)",
              animation: "sweep-right 8s linear 2s infinite",
            }}
          />

          {/* alert ring */}
          <div
            className="pointer-events-none absolute top-[44%] left-[74%] h-3 w-3 rounded-full border-2 border-red-500/80"
            style={{ animation: "pulse-ring 1.5s ease-in-out infinite" }}
          />
        </div>
      </div>

      <div className="px-10 pt-12 pb-3 text-center">
        <h1 className="m-0 font-heading text-[clamp(36px,5.5vw,72px)] leading-[1.05] font-extrabold tracking-[-2.5px] text-white">
          <WordReveal text="Vision Intelligence" />
        </h1>
        <p className="mt-2 font-heading text-[clamp(16px,2vw,24px)] leading-[1.3] font-light tracking-wide text-white/40">
          for Real-World Decisions
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 py-7">
        <Magnetic>
          <a
            href="#cases"
            className="rounded-[10px] bg-cyan-500 px-8 py-[13px] font-heading text-[15px] font-semibold text-white transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            See Our Work
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href="#solutions"
            className="rounded-[10px] border border-white/12 bg-white/6 px-8 py-[13px] font-heading text-[15px] font-semibold text-white/70 transition-all duration-[250ms] hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            Learn More
          </a>
        </Magnetic>
      </div>

      <div className="flex flex-wrap justify-center gap-8 py-8 sm:gap-12">
        {heroStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <Counter
              value={stat.value}
              className="font-heading text-[28px] font-extrabold text-white"
            />
            <div className="mt-1.5 font-body text-[11px] text-white/30">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="h-20 bg-gradient-to-b from-navy to-slate-50" />
    </div>
  );
}
