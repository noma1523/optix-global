import { Monitor, Bot, LineChart, Settings, DollarSign } from "lucide-react";
import Reveal from "./effects/Reveal";

const expertises = [
  { num: "01", icon: Monitor, title: "Transformation Digitale", desc: "Digitalisation complète de vos processus, modernisation organisationnelle et optimisation de vos systèmes internes." },
  { num: "02", icon: Bot, title: "Automatisation & IA", desc: "Workflows automatisés, agents intelligents et réduction drastique des tâches manuelles grâce à l'IA." },
  { num: "03", icon: LineChart, title: "Stratégie d'Entreprise", desc: "Analyse stratégique approfondie, optimisation de votre modèle économique et structuration de votre croissance." },
  { num: "04", icon: Settings, title: "Optimisation Opérationnelle", desc: "Amélioration continue des processus, pilotage par KPIs et élimination des inefficacités." },
  { num: "05", icon: DollarSign, title: "Performance Financière", desc: "Tableaux de bord financiers intelligents, analyse de rentabilité et optimisation budgétaire." },
];

const ExpertiseSection = () => {
  return (
    <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-6">
        <Reveal className="mb-16 text-center">
          <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
            Nos expertises
          </span>
          <h2 className="font-display text-3xl md:text-5xl">
            5 domaines. <span className="text-brand">1 vision.</span>
          </h2>
        </Reveal>

        <div className="mx-auto max-w-5xl space-y-3">
          {expertises.map((exp, i) => (
            <Reveal key={exp.num} delay={i * 0.06} x={-24} y={0}>
              <div className="group relative flex flex-col gap-5 overflow-hidden rounded-2xl glass p-6 transition-all duration-300 hover:bg-foreground/[0.06] md:flex-row md:items-center md:p-8">
                {/* Left accent bar that lights up on hover */}
                <span className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-gradient-to-b from-accent to-[hsl(var(--aurora-cyan))] transition-transform duration-300 group-hover:scale-y-100" />
                <div className="flex items-center gap-5 md:w-1/3">
                  <span className="font-display text-4xl font-light text-foreground/15 transition-colors group-hover:text-accent/40">
                    {exp.num}
                  </span>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20 transition-transform duration-300 group-hover:scale-110">
                    <exp.icon size={18} />
                  </div>
                  <h3 className="font-display text-lg">{exp.title}</h3>
                </div>
                <div className="md:w-2/3">
                  <p className="text-sm leading-relaxed text-foreground/55">{exp.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
