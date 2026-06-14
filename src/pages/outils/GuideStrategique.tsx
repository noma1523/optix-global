import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Download } from "lucide-react";
import AuroraBackground from "@/components/effects/AuroraBackground";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import MagneticButton from "@/components/effects/MagneticButton";

const etapes = [
  { num: "01", title: "Clarifier votre vision et votre ambition", desc: "Exercice de vision : définissez ce que votre entreprise doit devenir dans 3, 5 et 10 ans. Questions directrices pour cristalliser votre ambition." },
  { num: "02", title: "Analyser votre environnement", desc: "Templates SWOT et PESTEL pré-remplis. Grille d'analyse concurrentielle adaptée au contexte africain." },
  { num: "03", title: "Définir votre positionnement unique", desc: "Canvas de proposition de valeur. Exercice de différenciation par rapport à vos concurrents directs et indirects." },
  { num: "04", title: "Identifier vos axes de croissance", desc: "Matrice de priorisation des opportunités. Analyse risque/rendement pour chaque axe de croissance identifié." },
  { num: "05", title: "Traduire la stratégie en objectifs mesurables", desc: "Framework OKR adapté. Définition d'indicateurs SMART pour chaque objectif stratégique." },
  { num: "06", title: "Construire votre plan d'action trimestriel", desc: "Template de plan d'action avec responsabilités, délais et ressources. Priorisation par impact et faisabilité." },
  { num: "07", title: "Mettre en place votre système de suivi", desc: "Modèle de tableau de bord stratégique. Fréquence de revue et processus de décision recommandés." },
];

const contents = [
  "Un guide PDF de 30 pages avec exercices pratiques",
  "Les 7 étapes essentielles de la construction stratégique",
  "Templates de matrices : SWOT, PESTEL, analyse concurrentielle, canvas stratégique",
  "Des questions directrices pour chaque étape",
  "Des exemples concrets tirés du contexte africain",
];

const GuideStrategique = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-14 noise">
        <AuroraBackground grid intensity={1} />
        <div className="container relative z-10 mx-auto px-6">
          <Link
            to="/outils"
            className="group mb-8 inline-flex items-center gap-2 text-sm text-foreground/55 transition-colors hover:text-accent"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" /> Retour aux outils
          </Link>
          <Reveal>
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Guide stratégique
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <BookOpen size={24} />
              </div>
              <h1 className="font-display text-3xl md:text-5xl">
                Guide de Structuration <span className="text-brand">Stratégique</span>
              </h1>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-foreground/55 leading-relaxed">
              Construisez votre stratégie de croissance en 7 étapes avec ce guide pratique et actionnable.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contenu */}
      <section className="relative overflow-hidden py-16 lg:py-20">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-4xl">
            {/* Ce que contient le guide */}
            <Reveal className="mb-14">
              <h2 className="mb-6 font-display text-2xl md:text-3xl">
                Ce que contient le <span className="text-brand">guide</span>
              </h2>
              <div className="glass glow-border rounded-2xl p-6 md:p-8">
                <div className="space-y-4">
                  {contents.map((c, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                      <span className="text-sm leading-relaxed text-foreground/70">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Les 7 étapes du guide */}
            <Reveal className="mb-8">
              <h2 className="font-display text-2xl md:text-3xl">
                Les 7 <span className="text-aurora">étapes</span> du guide
              </h2>
            </Reveal>
            <div className="mb-14 grid gap-5 md:grid-cols-2">
              {etapes.map((e, i) => (
                <Reveal key={e.num} delay={i * 0.05} className="h-full">
                  <TiltCard className="group h-full" max={8}>
                    <div className="glass glow-border relative flex h-full gap-5 overflow-hidden rounded-2xl p-6 md:p-7">
                      <span className="font-display text-4xl font-light text-foreground/10">{e.num}</span>
                      <div>
                        <h3 className="mb-2 font-display text-lg">{e.title}</h3>
                        <p className="text-sm leading-relaxed text-foreground/55">{e.desc}</p>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>

            {/* CTA */}
            <Reveal>
              <div className="glass-strong glow-border relative overflow-hidden rounded-2xl p-8 text-center md:p-12">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                  <Download size={24} />
                </div>
                <h3 className="mb-4 font-display text-2xl">
                  Téléchargez le guide <span className="text-brand">gratuitement</span>
                </h3>
                <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-foreground/55">
                  Guide PDF de 30 pages avec exercices pratiques et templates stratégiques.
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                  <MagneticButton>
                    <a
                      href="mailto:contact@optixglobal.africa?subject=Demande guide stratégique"
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                    >
                      <Download size={18} /> Recevoir le guide par email
                    </a>
                  </MagneticButton>
                  <MagneticButton strength={0.25}>
                    <Link
                      to="/contact"
                      className="group inline-flex items-center justify-center gap-3 rounded-full glass px-8 py-4 text-sm font-semibold uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground"
                    >
                      Accompagnement personnalisé
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default GuideStrategique;
