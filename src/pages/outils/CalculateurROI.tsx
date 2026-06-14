import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calculator, RotateCcw } from "lucide-react";
import Reveal from "@/components/effects/Reveal";
import Counter from "@/components/effects/Counter";
import MagneticButton from "@/components/effects/MagneticButton";
import AuroraBackground from "@/components/effects/AuroraBackground";

const CalculateurROI = () => {
  const [employees, setEmployees] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [automationRate, setAutomationRate] = useState("60");
  const [showResults, setShowResults] = useState(false);

  const emp = parseFloat(employees) || 0;
  const hrs = parseFloat(hoursPerWeek) || 0;
  const rate = parseFloat(hourlyRate) || 0;
  const autoRate = parseFloat(automationRate) / 100;

  const weeklyHoursSaved = Math.round(emp * hrs * autoRate);
  const annualHoursSaved = weeklyHoursSaved * 48;
  const annualSavings = Math.round(annualHoursSaved * rate);
  const monthlySavings = Math.round(annualSavings / 12);
  const investEstimate = Math.round(annualSavings * 0.25);
  const roi = investEstimate > 0 ? Math.round((annualSavings / investEstimate) * 100) : 0;
  const paybackMonths = monthlySavings > 0 ? Math.round(investEstimate / monthlySavings) : 0;

  const canCalculate = emp > 0 && hrs > 0 && rate > 0;

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 transition-colors focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent";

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
              Outil interactif
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <Calculator size={24} />
              </div>
              <h1 className="font-display text-3xl md:text-5xl">
                Calculateur de <span className="text-brand">ROI</span>
              </h1>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="max-w-2xl text-base leading-relaxed text-foreground/55">
              Chiffrez le retour sur investissement de l'automatisation dans votre organisation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Calculateur */}
      <section className="relative overflow-hidden bg-card/40 py-20 lg:py-28">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-3xl">
            {!showResults ? (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="glass glow-border rounded-2xl p-6 md:p-10">
                  <h2 className="mb-8 font-display text-2xl md:text-3xl">Renseignez vos données</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-foreground/80">
                        Nombre de collaborateurs concernés
                      </label>
                      <input
                        type="number"
                        min="1"
                        className={inputClass}
                        placeholder="Ex: 15"
                        value={employees}
                        onChange={(e) => setEmployees(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-foreground/80">
                        Heures de tâches répétitives par collaborateur / semaine
                      </label>
                      <input
                        type="number"
                        min="0.5"
                        step="0.5"
                        className={inputClass}
                        placeholder="Ex: 8"
                        value={hoursPerWeek}
                        onChange={(e) => setHoursPerWeek(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-foreground/80">
                        Coût horaire moyen (€)
                      </label>
                      <input
                        type="number"
                        min="1"
                        className={inputClass}
                        placeholder="Ex: 15"
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-foreground/80">
                        Taux d'automatisation estimé :{" "}
                        <span className="text-accent">{automationRate}%</span>
                      </label>
                      <input
                        type="range"
                        min="20"
                        max="90"
                        step="5"
                        className="w-full accent-accent"
                        value={automationRate}
                        onChange={(e) => setAutomationRate(e.target.value)}
                      />
                      <div className="mt-1 flex justify-between text-xs text-foreground/45">
                        <span>20%</span>
                        <span>90%</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10">
                    {canCalculate ? (
                      <MagneticButton>
                        <button
                          onClick={() => setShowResults(true)}
                          className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                        >
                          Calculer mon ROI
                          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </button>
                      </MagneticButton>
                    ) : (
                      <button
                        disabled
                        className="inline-flex cursor-not-allowed items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground opacity-40"
                      >
                        Calculer mon ROI <ArrowRight size={18} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="mb-10 text-center font-display text-3xl md:text-4xl">
                  Votre Projection <span className="text-aurora">ROI</span>
                </h2>

                <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3">
                  {[
                    { label: "Heures récupérées / semaine", value: `${weeklyHoursSaved}h`, count: true },
                    { label: "Heures récupérées / an", value: `${annualHoursSaved}h`, count: true },
                    { label: "Économie annuelle", value: `${annualSavings.toLocaleString()} €`, count: false },
                    { label: "Économie mensuelle", value: `${monthlySavings.toLocaleString()} €`, count: false },
                    { label: "Investissement estimé", value: `${investEstimate.toLocaleString()} €`, count: false },
                    { label: "Retour sur investissement", value: `${roi}%`, count: true },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="glass glow-border rounded-2xl p-5 text-center md:p-6"
                    >
                      <p className="mb-2 text-xs text-foreground/55">{item.label}</p>
                      {item.count ? (
                        <Counter value={item.value} className="font-display text-2xl text-accent md:text-3xl" />
                      ) : (
                        <p className="font-display text-2xl text-accent md:text-3xl">{item.value}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="glass-strong glow-border relative mb-10 overflow-hidden rounded-2xl p-8">
                  <h3 className="mb-4 font-display text-xl">
                    Résumé <span className="text-brand">Exécutif</span>
                  </h3>
                  <div className="space-y-3 text-sm leading-relaxed text-foreground/70">
                    <p>
                      En automatisant {automationRate}% des tâches répétitives de vos {emp} collaborateurs, votre
                      organisation peut récupérer{" "}
                      <strong className="font-semibold text-accent">{weeklyHoursSaved} heures par semaine</strong>.
                    </p>
                    <p>
                      Cela représente une économie annuelle de{" "}
                      <strong className="font-semibold text-accent">{annualSavings.toLocaleString()} €</strong> pour un
                      investissement estimé à {investEstimate.toLocaleString()} €.
                    </p>
                    <p>
                      Le retour sur investissement est de{" "}
                      <strong className="font-semibold text-accent">{roi}%</strong> avec un délai de rentabilité estimé à{" "}
                      <strong className="font-semibold text-accent">{paybackMonths} mois</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <MagneticButton>
                    <Link
                      to="/contact"
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                    >
                      Discuter avec un expert
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </MagneticButton>
                  <button
                    onClick={() => setShowResults(false)}
                    className="group inline-flex items-center justify-center gap-3 rounded-full glass px-8 py-4 text-sm font-semibold uppercase tracking-wider text-foreground transition-all hover:text-accent"
                  >
                    <RotateCcw size={18} /> Modifier les données
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CalculateurROI;
