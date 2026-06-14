import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";
import AuroraBackground from "@/components/effects/AuroraBackground";
import MagneticButton from "@/components/effects/MagneticButton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="dark min-h-screen bg-background text-foreground antialiased">
      <Navbar />
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden noise">
        <AuroraBackground grid intensity={1} />

        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            {/* Kicker */}
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full glass px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent"
            >
              <Compass size={13} />
              Error
            </motion.span>

            {/* Big 404 */}
            <motion.h1
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.25,
                duration: 0.8,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="text-aurora select-none font-display text-[28vw] font-light leading-[0.85] tracking-tighter sm:text-[24vw] md:text-[18rem] lg:text-[20rem]"
            >
              404
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mb-8 h-px w-28 origin-center bg-gradient-to-r from-transparent via-accent to-transparent"
            />

            {/* Message */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-10 max-w-md text-lg font-light leading-relaxed text-foreground/60 md:text-xl"
            >
              Oops! Page not found
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <MagneticButton>
                <Link
                  to="/"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                >
                  <ArrowLeft
                    size={16}
                    className="transition-transform group-hover:-translate-x-1"
                  />
                  Return to Home
                </Link>
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Soft floating glow accent behind the numeral */}
        {!reduce && (
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-[radial-gradient(circle,hsl(var(--accent)/0.12),transparent_70%)] blur-3xl" />
        )}
      </section>
      <Footer />
    </div>
  );
};

export default NotFound;
