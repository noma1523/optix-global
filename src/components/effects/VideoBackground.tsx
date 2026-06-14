import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface VideoBackgroundProps {
  /** Path under /public, e.g. "/videos/globe-network.mp4" */
  src: string;
  /** Poster image shown before play / under reduced motion */
  poster?: string;
  className?: string;
  /** Base obsidian scrim opacity (0–1) for text legibility. Default 0.55 */
  overlay?: number;
  /** Royal-blue tint to unify the footage with the theme */
  tint?: boolean;
  /** Masked tech-grid overlay */
  grid?: boolean;
  /** Direction of the legibility fade — where the content sits */
  focus?: "left" | "center" | "bottom";
}

/**
 * Cinematic looping video backdrop for page heroes. Muted + playsInline so it
 * autoplays on mobile; only plays while on-screen (IntersectionObserver) to
 * save CPU/bandwidth; under prefers-reduced-motion it stays on the poster frame.
 * Layered overlays (tint + obsidian scrim + vignette + grid) keep headline text
 * readable and blend the footage into the Obsidian-Aurora theme.
 */
const VideoBackground = ({
  src,
  poster,
  className = "",
  overlay = 0.55,
  tint = true,
  grid = true,
  focus = "left",
}: VideoBackgroundProps) => {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  // Resolve root-absolute public paths against Vite's base (e.g. "/optix-global/")
  // so videos/posters load correctly when the site is served under a sub-path.
  const asset = (p?: string) =>
    !p ? p : p.startsWith("/") ? import.meta.env.BASE_URL.replace(/\/$/, "") + p : p;

  useEffect(() => {
    const vid = ref.current;
    if (!vid || reduce) return; // reduced motion → keep the poster frame
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(vid);
    return () => io.disconnect();
  }, [reduce]);

  const fade =
    focus === "left"
      ? "bg-gradient-to-r from-background via-background/65 to-transparent"
      : focus === "bottom"
      ? "bg-gradient-to-t from-background via-background/30 to-transparent"
      : "bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,transparent,hsl(var(--background)/0.85))]";

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <video
        ref={ref}
        muted
        loop
        playsInline
        autoPlay={!reduce}
        preload="metadata"
        poster={asset(poster)}
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      >
        <source src={asset(src)} type="video/mp4" />
      </video>

      {/* brand blue tint */}
      {tint && <div className="absolute inset-0 bg-[hsl(var(--accent)/0.14)]" />}
      {/* base obsidian scrim */}
      <div className="absolute inset-0" style={{ background: `hsl(var(--background) / ${overlay})` }} />
      {/* directional legibility fade */}
      <div className={`absolute inset-0 ${fade}`} />
      {/* bottom fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
      {grid && <div className="absolute inset-0 grid-fade opacity-20" />}
    </div>
  );
};

export default VideoBackground;
