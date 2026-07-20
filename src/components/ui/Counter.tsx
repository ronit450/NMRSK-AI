"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

/** Animates the leading number in `value` (e.g. "99.4%", "2,843") from 0 on scroll into view, keeping any prefix/suffix text static. */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);
  const [flash, setFlash] = useState(false);
  const match = value.match(/[\d,]+\.?\d*/);

  useEffect(() => {
    if (!isInView || !match || match.index === undefined) return;
    const raw = match[0];
    const target = parseFloat(raw.replace(/,/g, ""));
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const hasCommas = raw.includes(",");
    const prefix = value.slice(0, match.index);
    const suffix = value.slice(match.index + raw.length);

    const controls = animate(0, target, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate(v) {
        const num = decimals ? v.toFixed(decimals) : Math.round(v).toString();
        const formatted = hasCommas ? Number(num).toLocaleString("en-US") : num;
        setDisplay(`${prefix}${formatted}${suffix}`);
      },
      onComplete() {
        setFlash(true);
        setTimeout(() => setFlash(false), 450);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  return (
    <span
      ref={ref}
      className={`${className ?? ""} transition-colors duration-300 ${flash ? "text-amber-500" : ""}`}
    >
      {match ? display : value}
    </span>
  );
}
