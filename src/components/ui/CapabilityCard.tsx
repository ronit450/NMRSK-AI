import Image from "next/image";
import { cn } from "@/lib/utils";

type CapabilityCardProps = {
  title: string;
  sub: string;
  image: string;
  tags?: string[];
  numberLabel?: string;
  aspect?: "video" | "square" | "wide";
  dark?: boolean;
};

const aspectClass: Record<NonNullable<CapabilityCardProps["aspect"]>, string> = {
  video: "aspect-video",
  square: "aspect-square",
  wide: "aspect-[16/10]",
};

export function CapabilityCard({
  title,
  sub,
  image,
  tags,
  numberLabel,
  aspect = "video",
  dark = false,
}: CapabilityCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl transition-all duration-[400ms] hover:-translate-y-1.5 hover:scale-[1.02]",
        dark
          ? "shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_50px_rgba(6,182,212,0.15),0_8px_24px_rgba(0,0,0,0.4)]"
          : "shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_50px_rgba(6,182,212,0.1),0_8px_24px_rgba(0,0,0,0.12)]"
      )}
    >
      <div className={cn("relative w-full", aspectClass[aspect])}>
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 45%, rgba(0,0,0,0.05) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/6 transition-colors duration-[400ms] group-hover:border-cyan-400/25" />

      {numberLabel && (
        <div className="pointer-events-none absolute top-3 left-3.5 font-heading text-4xl font-extrabold text-cyan-400/12">
          {numberLabel}
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="mb-1 font-heading text-[17px] font-bold leading-tight text-white">
          {title}
        </div>
        <div className="font-body text-xs leading-snug text-white/45">{sub}</div>
        {tags && tags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[10px] border border-cyan-400/20 bg-cyan-400/12 px-2 py-0.5 font-body text-[10px] font-medium text-cyan-400/85"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path
            d="M2 10L10 2M10 2H4M10 2v6"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
