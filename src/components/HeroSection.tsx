import { Suspense, lazy } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import AuroraBackground from "./effects/AuroraBackground";
import MagneticButton from "./effects/MagneticButton";
import Counter from "./effects/Counter";

const Globe3D = lazy(() => import("./effects/Globe3D"));

const stats = [
  { val: "4×", label: "Productivité" },
  { val: "5", label: "Expertises" },
  { val: "6+", label: "Secteurs" },
];

/** Static CSS orb used while the WebGL globe loads or under reduced motion. */
const GlobeFallback = () => (
  <div className="relative h-full w-full">
    <div className="absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,hsl(var(--accent)/0.35),transparent_60%)] blur-2xl" />
    <div className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30" />
    <div className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[hsl(var(--aurora-cyan)/0.2)]" />
  </div>
);

const HeroSection = () => {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden noise">
      <AuroraBackground />

      {/* 3D globe — sits to the right, bleeding behind the headline on large screens */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-0 flex w-full items-center justify-center lg:w-[60%] lg:justify-end">
        <div className="h-[78vw] max-h-[760px] w-[78vw] max-w-[760px] opacity-50 lg:translate-x-[12%] lg:opacity-100">
          {reduce ? (
            <GlobeFallback />
          ) : (
            <Suspense fallback={<GlobeFallback />}>
              <Globe3D className="h-full w-full" />
            </Suspense>
          )}
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full glass px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-foreground/70">
              Optimizing Africa&apos;s Future
            </span>
          </motion.div>

          {/* Company name */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="mb-5 font-display text-6xl font-light leading-[0.92] tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-[7rem]"
          >
            Optix
            <br />
            <span className="text-aurora font-medium">Global</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mb-8 h-px w-28 origin-left bg-gradient-to-r from-accent to-transparent"
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-10 max-w-xl text-base font-light leading-relaxed text-foreground/60 md:text-lg"
          >
            Cabinet africain de transformation stratégique et technologique. Nous structurons la
            croissance, automatisons les processus et intégrons l&apos;intelligence artificielle.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticButton>
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
              >
                <Sparkles size={16} />
                Démarrer votre transformation
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.25}>
              <Link
                to="/methode"
                className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground"
              >
                Notre méthode
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16 flex flex-wrap gap-x-12 gap-y-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <Counter
                  value={s.val}
                  className="font-display text-3xl font-light text-brand md:text-4xl"
                />
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-foreground/40">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-foreground/20 p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
