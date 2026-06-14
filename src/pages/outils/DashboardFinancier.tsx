import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Download,
  PieChart,
  LineChart,
} from "lucide-react";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import MagneticButton from "@/components/effects/MagneticButton";
import AuroraBackground from "@/components/effects/AuroraBackground";

const kpis = [
  "Chiffre d'affaires mensuel et cumulé",
  "Coûts fixes et variables",
  "Marge brute et nette",
  "Trésorerie disponible",
  "Point mort (break-even)",
  "Évolution des dépenses par catégorie",
  "Comparaison budget vs réel",
];

const features = [
  "Tableau de bord prêt à l'emploi avec les KPIs financiers essentiels",
  "Visualisations claires et automatisées",
  "Suivi mensuel automatisé dès que vous entrez vos données",
  "Alertes intégrées pour signaler les déviations importantes",
  "Guide d'utilisation pas à pas inclus",
];

const previewKpis = [
  { label: "CA Mensuel", value: "—", sub: "À remplir" },
  { label: "Marge Nette", value: "—%", sub: "Calculé auto." },
  { label: "Trésorerie", value: "—", sub: "À remplir" },
  { label: "Point Mort", value: "—", sub: "Calculé auto." },
];

/** Heights (in %) for the decorative evolution bar-chart — purely visual. */
const evolutionBars = [38, 52, 44, 66, 58, 74, 62, 82, 70, 90, 78, 96];

const DashboardFinancier = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 lg:pb-20">
        <AuroraBackground grid intensity={1} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal>
            <Link
              to="/outils"
              className="group mb-8 inline-flex items-center gap-2 text-sm text-foreground/55 transition-colors hover:text-accent"
            >
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Retour aux outils
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Outil financier
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <BarChart3 size={24} />
              </div>
              <h1 className="font-display text-3xl md:text-5xl">
                Tableau de Bord <span className="text-brand">Financier</span>
              </h1>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="max-w-2xl text-base leading-relaxed text-foreground/55">
              Pilotez votre santé financière avec un template professionnel prêt à l'emploi.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Aperçu du Dashboard */}
      <section className="relative overflow-hidden bg-card/40 py-20 lg:py-28">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass glow-border relative rounded-2xl p-6 md:p-10"
              >
                <h2 className="mb-8 text-center font-display text-2xl md:text-3xl">
                  Aperçu du <span className="text-aurora">Dashboard</span>
                </h2>

                {/* KPI cards */}
                <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {previewKpis.map((kpi, i) => (
                    <Reveal key={i} delay={i * 0.06}>
                      <div className="glass rounded-xl border border-white/10 p-4 text-center">
                        <p className="mb-1 text-xs text-foreground/55">{kpi.label}</p>
                        <p className="font-display text-2xl text-accent">{kpi.value}</p>
                        <p className="mt-1 text-xs text-foreground/45">{kpi.sub}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>

                {/* Evolution chart area (decorative, blue/cyan) */}
                <div className="mb-4 rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <p className="mb-4 text-sm text-foreground/55">
                    📊 Graphiques d'évolution (revenus, dépenses, marges)
                  </p>
                  <div
                    className="flex h-40 items-end justify-between gap-1.5 md:gap-2"
                    aria-hidden="true"
                  >
                    {evolutionBars.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.04, duration: 0.5, ease: "easeOut" }}
                        style={{ height: `${h}%` }}
                        className="w-full origin-bottom rounded-t-md bg-gradient-to-t from-accent/30 via-accent/70 to-[hsl(var(--aurora-cyan))]"
                      />
                    ))}
                  </div>
                </div>

                {/* Secondary charts */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] p-6 text-center">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <PieChart size={18} />
                    </div>
                    <p className="text-sm text-foreground/55">
                      📈 Répartition des dépenses par catégorie
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] p-6 text-center">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[hsl(var(--aurora-cyan))]/10 text-[hsl(var(--aurora-cyan))] ring-1 ring-[hsl(var(--aurora-cyan))]/20">
                      <LineChart size={18} />
                    </div>
                    <p className="text-sm text-foreground/55">📉 Budget vs Réel</p>
                  </div>
                </div>
              </motion.div>
            </Reveal>

            {/* Listes : inclus + indicateurs */}
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <Reveal delay={0.05} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <h3 className="mb-5 font-display text-xl">Ce qui est inclus</h3>
                    <div className="space-y-3">
                      {features.map((f, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                          <span className="text-sm leading-relaxed text-foreground/55">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>

              <Reveal delay={0.1} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <h3 className="mb-5 font-display text-xl">Indicateurs inclus</h3>
                    <div className="space-y-3">
                      {kpis.map((k, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span className="text-sm leading-relaxed text-foreground/55">{k}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </div>

            {/* CTA */}
            <Reveal delay={0.05}>
              <div className="glass-strong glow-border relative mt-10 overflow-hidden rounded-2xl p-8 text-center md:p-10">
                <h3 className="mb-4 font-display text-xl md:text-2xl">
                  Téléchargez le template <span className="text-brand">gratuitement</span>
                </h3>
                <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-foreground/55">
                  Fichier Google Sheets / Excel prêt à l'emploi avec guide d'utilisation intégré.
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                  <MagneticButton>
                    <a
                      href="mailto:contact@optixglobal.africa?subject=Demande template dashboard financier"
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                    >
                      <Download size={18} /> Recevoir le template par email
                    </a>
                  </MagneticButton>
                  <MagneticButton strength={0.25}>
                    <Link
                      to="/contact"
                      className="group inline-flex items-center justify-center gap-3 rounded-full glass px-8 py-4 text-sm font-semibold uppercase tracking-wider text-foreground transition-all hover:text-accent"
                    >
                      Dashboard personnalisé
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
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

export default DashboardFinancier;
