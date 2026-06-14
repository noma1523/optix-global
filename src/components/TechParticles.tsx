import { useEffect, useRef } from "react";

interface TechParticlesProps {
  count?: number;
  color?: "gold" | "blue" | "white";
  className?: string;
}

const TechParticles = ({ count = 12, color = "gold", className = "" }: TechParticlesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const colorMap = {
    gold: "hsl(214 92% 58% / 0.4)",
    blue: "hsl(190 95% 56% / 0.2)",
    white: "hsl(0 0% 100% / 0.18)",
  };

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="tech-particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${8 + Math.random() * 12}s`,
            animationDelay: `${Math.random() * 8}s`,
            background: colorMap[color],
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
          }}
        />
      ))}
      {/* Grid nodes */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={`dot-${i}`}
          className="tech-dot"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  );
};

export default TechParticles;
