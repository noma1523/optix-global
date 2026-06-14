import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * A soft aurora spotlight that trails the cursor across the dark shell.
 * Mounted once at the page root. Auto-disables on touch devices and when the
 * user prefers reduced motion.
 */
const SpotlightCursor = () => {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[60] hidden lg:block"
      style={{
        left: sx,
        top: sy,
        x: "-50%",
        y: "-50%",
        width: 520,
        height: 520,
        borderRadius: "9999px",
        background:
          "radial-gradient(circle, hsl(var(--accent) / 0.10), hsl(var(--aurora-cyan) / 0.05) 40%, transparent 70%)",
        filter: "blur(8px)",
      }}
    />
  );
};

export default SpotlightCursor;
