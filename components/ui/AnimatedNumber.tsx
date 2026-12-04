"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type AnimatedNumberProps = {
  target: string;
  duration?: number;
  className?: string;
};

const parseTarget = (raw: string): { prefix: string; value: number; suffix: string; decimals: number } => {
  const match = raw.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { prefix: "", value: 0, suffix: raw, decimals: 0 };
  const [, prefix, numStr, suffix] = match;
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return { prefix, value: parseFloat(numStr), suffix, decimals };
};

export function AnimatedNumber({ target, duration = 2, className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const reduced = useReducedMotion();
  const { prefix, value, suffix, decimals } = parseTarget(target);
  const format = (v: number) =>
    prefix + (decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString()) + suffix;

  // Sunucu HTML'i gercek degeri basar (Google ve AI botlari "0" okumasin).
  // Animasyon yalniz tarayicida, eleman gorunur olunca DOM uzerinden oynar.
  useEffect(() => {
    if (!inView || reduced || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}
