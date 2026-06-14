import { Search, PenTool, Rocket, RefreshCw } from "lucide-react";
import Reveal from "./effects/Reveal";
import TiltCard from "./effects/TiltCard";

const phases = [
  { icon: Search, num: "01", title: "Diagnostic", desc: "Analyse approfondie de votre situation actuelle : processus, systèmes, organisation et potentiel de croissance." },
  { icon: PenTool, num: "02", title: "Conception", desc: "Stratégie sur mesure et solutions technologiques adaptées à vos objectifs spécifiques." },
  { icon: Rocket, num: "03", title: "Implémentation", desc: "Mise en place concrète des systèmes, automatisations et agents IA dans votre organisation." },
  { icon: RefreshCw, num: "04", title: "Optimisation", desc: "Suivi des performances, ajustements progressifs et amélioration continue." },
];

const MethodSection = () => {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-6">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
            Notre approche
          </span>
          <h2 className="mb-4 font-display text-3xl md:text-5xl">
            Méthode en <span className="text-brand">4 phases</span>
          </h2>
          <p className="text-sm leading-relaxed text-foreground/55">
            Une approche structurée, éprouvée et adaptée à chaque organisation.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase, i) => (
            <Reveal key={phase.num} delay={i * 0.1} className="h-full">
              <TiltCard className="group h-full" max={8}>
                <div className="glass glow-border relative flex h-full flex-col overflow-hidden rounded-2xl p-7">
                  <div className="mb-4 font-display text-5xl font-light text-foreground/10">{phase.num}</div>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 text-accent ring-1 ring-accent/20">
                    <phase.icon size={18} />
                  </div>
                  <h3 className="mb-3 font-display text-lg">{phase.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/55">{phase.desc}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodSection;
