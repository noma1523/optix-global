import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CounterProps {
  /** e.g. "4×", "6+", "5", "98%" — the leading number is animated, the rest kept as suffix */
  value: string;
  className?: string;
  duration?: number;
}

/**
 * Counts up to the numeric part of `value` when scrolled into view,
 * preserving any prefix/suffix (×, +, %, …). Static under reduced motion.
 */
const Counter = ({ value, className, duration = 1.6 }: CounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  const match = value.match(/([\d.,]+)/);
  const target = match ? parseFloat(match[1].replace(",", ".")) : 0;
  const prefix = match ? value.slice(0, match.index) : "";
  const suffix = match ? value.slice((match.index ?? 0) + match[1].length) : value;
  const decimals = match && match[1].includes(".") ? 1 : 0;

  const [display, setDisplay] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView || reduce || !match) {
      if (match) setDisplay(target);
      return;
    }
    let raf = 0;
    let start = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target, duration, match]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export default Counter;
