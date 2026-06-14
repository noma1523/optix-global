import { Landmark, ShoppingCart, Wheat, Factory, HeartPulse, Users } from "lucide-react";
import Reveal from "./effects/Reveal";
import TiltCard from "./effects/TiltCard";

const sectors = [
  { icon: Landmark, label: "Services Financiers", desc: "Fintech, banques, assurances, microfinance." },
  { icon: ShoppingCart, label: "Commerce & Distribution", desc: "Digitalisation des chaînes de valeur." },
  { icon: Wheat, label: "Agriculture", desc: "Intégration technologique pour l'agribusiness." },
  { icon: Factory, label: "Industrie", desc: "Modernisation et maintenance prédictive." },
  { icon: HeartPulse, label: "Santé", desc: "Digitalisation des établissements de santé." },
  { icon: Users, label: "PME & Startups", desc: "Structuration et croissance rapide." },
];

const SectorsSection = () => {
  return (
    <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-6">
        <Reveal className="mb-16 text-center">
          <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
            Secteurs d'intervention
          </span>
          <h2 className="font-display text-3xl md:text-5xl">
            Partout où <span className="text-brand">l'ambition</span> existe.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {sectors.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07} className="h-full">
              <TiltCard className="group h-full" max={9}>
                <div className="glass glow-border flex h-full flex-col items-center rounded-2xl p-8 text-center transition-colors duration-300">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/15 to-transparent text-accent ring-1 ring-accent/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                    <s.icon size={22} />
                  </div>
                  <h3 className="mb-2 font-display text-lg">{s.label}</h3>
                  <p className="text-xs leading-relaxed text-foreground/55">{s.desc}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectorsSection;
