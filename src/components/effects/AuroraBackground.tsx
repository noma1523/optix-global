interface AuroraBackgroundProps {
  className?: string;
  /** Show the faint masked grid overlay */
  grid?: boolean;
  /** Intensity of the aurora blobs (0–1) */
  intensity?: number;
}

/**
 * Layered, slowly drifting aurora glows (gold · cyan · violet) on the
 * obsidian background, with an optional fading tech-grid. Pure CSS — cheap,
 * GPU-composited, and disabled motion respects the global reduced-motion rule
 * (animation classes simply pause via the media query in index.css contexts).
 */
const AuroraBackground = ({ className = "", grid = true, intensity = 1 }: AuroraBackgroundProps) => {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {grid && <div className="absolute inset-0 grid-fade opacity-70" />}

      {/* Gold core glow */}
      <div
        className="absolute -top-1/4 left-1/2 h-[60vw] w-[60vw] -translate-x-1/2 rounded-full blur-3xl animate-aurora-drift"
        style={{
          background: `radial-gradient(circle, hsl(var(--aurora-gold) / ${0.16 * intensity}), transparent 60%)`,
        }}
      />
      {/* Cyan */}
      <div
        className="absolute top-1/3 -right-[10%] h-[45vw] w-[45vw] rounded-full blur-3xl animate-aurora-drift"
        style={{
          background: `radial-gradient(circle, hsl(var(--aurora-cyan) / ${0.12 * intensity}), transparent 62%)`,
          animationDelay: "-6s",
        }}
      />
      {/* Violet */}
      <div
        className="absolute -bottom-1/4 -left-[10%] h-[50vw] w-[50vw] rounded-full blur-3xl animate-aurora-drift"
        style={{
          background: `radial-gradient(circle, hsl(var(--aurora-violet) / ${0.12 * intensity}), transparent 60%)`,
          animationDelay: "-12s",
        }}
      />

      {/* Vignette to anchor content */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 30%, transparent 50%, hsl(var(--background) / 0.6))",
        }}
      />
    </div>
  );
};

export default AuroraBackground;
