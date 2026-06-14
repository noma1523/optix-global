import { Layers, Wrench, MapPin } from "lucide-react";
import Reveal from "./effects/Reveal";
import TiltCard from "./effects/TiltCard";

const differentiators = [
  { icon: Layers, title: "Cabinet Hybride", desc: "Alliance entre expertise stratégique, maîtrise technologique et intelligence artificielle." },
  { icon: Wrench, title: "Outils Propriétaires", desc: "Business plans automatisés, audits en ligne et tableaux de bord intelligents développés en interne." },
  { icon: MapPin, title: "Ancrage Africain", desc: "Compréhension profonde des réalités et opportunités spécifiques au continent." },
];

const equation = ["Stratégie", "Technologie", "Automatisation", "IA"];

const DiffSection = () => {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-6">
        <Reveal className="mb-16 text-center">
          <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
            Notre différence
          </span>
          <h2 className="mb-8 font-display text-3xl md:text-5xl">
            Ce qui nous <span className="text-brand">distingue</span>
          </h2>

          <div className="glass-strong inline-flex flex-wrap items-center justify-center gap-3 rounded-full px-8 py-4">
            {equation.map((word, i) => (
              <span key={word} className="flex items-center gap-3">
                <span className="font-display text-lg md:text-xl text-foreground">{word}</span>
                {i < equation.length - 1 && <span className="text-xl text-accent">+</span>}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {differentiators.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.1} className="h-full">
              <TiltCard className="group h-full" max={8}>
                <div className="glass glow-border flex h-full flex-col items-center rounded-2xl p-8 text-center">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-transparent text-accent ring-1 ring-accent/20 transition-all duration-300 group-hover:shadow-glow">
                    <d.icon size={22} />
                  </div>
                  <h3 className="mb-4 font-display text-xl">{d.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/55">{d.desc}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiffSection;
