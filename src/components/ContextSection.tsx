import { AlertTriangle, BarChart3, Monitor, Brain, CheckCircle2 } from "lucide-react";
import Reveal from "./effects/Reveal";
import TiltCard from "./effects/TiltCard";

const challenges = [
  { icon: AlertTriangle, title: "Processus inefficaces", desc: "Des opérations manuelles qui ralentissent la croissance et épuisent les ressources humaines." },
  { icon: BarChart3, title: "Manque d'outils de pilotage", desc: "Absence de KPIs clairs et de tableaux de bord pour guider les décisions stratégiques." },
  { icon: Monitor, title: "Faible digitalisation", desc: "Des systèmes obsolètes qui freinent l'intégration des nouvelles technologies." },
  { icon: Brain, title: "Difficulté d'intégration IA", desc: "Un écart croissant entre les entreprises qui adoptent l'IA et celles qui stagnent." },
];

const solutions = [
  "Digitalisation complète des processus métier",
  "Mise en place d'agents IA et workflows automatisés",
  "Tableaux de bord et KPIs en temps réel",
  "Accompagnement sur mesure et suivi continu",
  "ROI mesurable dès les premières semaines",
];

const ContextSection = () => {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-6">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
            Le contexte africain
          </span>
          <h2 className="mb-4 font-display text-3xl md:text-5xl">
            Des défis réels. Des solutions <span className="text-brand">concrètes.</span>
          </h2>
          <p className="text-sm leading-relaxed text-foreground/55">
            De nombreuses entreprises africaines sont freinées par des obstacles structurels que nous
            transformons en opportunités de croissance durable.
          </p>
        </Reveal>

        <div className="mb-16 grid gap-4 md:grid-cols-2">
          {challenges.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <TiltCard className="group h-full" max={6}>
                <div className="glass glow-border flex h-full gap-5 rounded-2xl p-6 transition-colors duration-300">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                    <c.icon size={18} />
                  </div>
                  <div>
                    <h3 className="mb-2 font-display text-lg">{c.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{c.desc}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-3xl p-10 md:p-14">
            {/* Aurora wash inside the panel */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,hsl(var(--accent)/0.18),transparent_60%)] blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,hsl(var(--aurora-cyan)/0.14),transparent_60%)] blur-2xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h3 className="mb-4 font-display text-2xl md:text-3xl">
                  Notre <span className="text-aurora">réponse</span>
                </h3>
                <p className="text-sm leading-relaxed text-foreground/60">
                  Optix Global transforme ces contraintes. Notre approche combine expertise stratégique
                  et maîtrise technologique pour convertir chaque obstacle en levier de performance durable.
                </p>
              </div>
              <div className="space-y-3">
                {solutions.map((s) => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                    <span className="text-sm text-foreground/80">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContextSection;
