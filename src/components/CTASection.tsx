import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./effects/Reveal";
import MagneticButton from "./effects/MagneticButton";

/**
 * Shared CTA band (homepage + Services page). The section is always a deep
 * navy (bg-primary) in both light and dark themes, so the aurora treatment
 * reads consistently on every page that mounts it.
 */
const CTASection = () => {
  return (
    <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground lg:py-32">
      {/* Aurora glows + grid (work on the navy band regardless of theme) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--aurora-gold)/0.22),transparent_60%)] blur-3xl" />
        <div className="absolute bottom-0 right-[8%] h-72 w-72 rounded-full bg-[radial-gradient(circle,hsl(var(--aurora-cyan)/0.16),transparent_60%)] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, #000, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, #000, transparent 75%)",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-display text-3xl text-primary-foreground md:text-4xl lg:text-5xl">
            Construisons ensemble{" "}
            <span className="bg-gradient-to-r from-accent to-[hsl(var(--aurora-cyan))] bg-clip-text text-transparent">
              l'avenir
            </span>{" "}
            de votre entreprise.
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-sm leading-relaxed text-primary-foreground/55">
            Rejoignez les organisations africaines qui ont choisi Optix Global comme partenaire de
            leur transformation.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <MagneticButton>
              <a
                href="mailto:contact@optixglobal.africa"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
              >
                <Mail size={16} />
                contact@optixglobal.africa
              </a>
            </MagneticButton>
            <MagneticButton strength={0.25}>
              <Link
                to="/methode"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/20 px-8 py-4 text-sm font-medium uppercase tracking-wider text-primary-foreground/80 backdrop-blur-sm transition-colors hover:border-primary-foreground/40 hover:text-primary-foreground"
              >
                Notre méthode
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CTASection;
