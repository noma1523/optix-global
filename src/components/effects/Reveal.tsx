import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  once?: boolean;
  duration?: number;
}

/**
 * Scroll-reveal wrapper with a consistent easing across the site.
 * Honors prefers-reduced-motion (renders content statically).
 */
const Reveal = ({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  once = true,
  duration = 0.7,
}: RevealProps) => {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
