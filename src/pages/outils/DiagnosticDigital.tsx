import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, Monitor, RotateCcw, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/effects/Reveal";
import AuroraBackground from "@/components/effects/AuroraBackground";
import MagneticButton from "@/components/effects/MagneticButton";

const dimensions = [
  "Infrastructure technologique",
  "Digitalisation des processus",
  "Présence et marketing digital",
  "Données et analytics",
  "Culture digitale des équipes",
  "Intégration de l'IA",
];

const questions = [
  // Infrastructure (0-3)
  { dim: 0, q: "Comment qualifiez-vous votre infrastructure informatique actuelle ?", options: ["Très moderne et cloud", "Correcte et fonctionnelle", "Vieillissante", "Quasi inexistante"] },
  { dim: 0, q: "Vos systèmes sont-ils interconnectés entre eux ?", options: ["Oui, via des APIs", "Partiellement", "Très peu", "Pas du tout"] },
  { dim: 0, q: "Quelle est la fiabilité de votre infrastructure (pannes, lenteurs) ?", options: ["Excellente (99%+)", "Bonne", "Des problèmes fréquents", "Très instable"] },
  // Processus (3-6)
  { dim: 1, q: "Quel pourcentage de vos processus métier sont digitalisés ?", options: ["Plus de 80%", "50-80%", "20-50%", "Moins de 20%"] },
  { dim: 1, q: "Utilisez-vous des workflows numériques pour les approbations ?", options: ["Oui, systématiquement", "Pour certains processus", "Rarement", "Non"] },
  { dim: 1, q: "Vos documents importants sont-ils dématérialisés ?", options: ["Entièrement", "En grande partie", "Partiellement", "Non, tout est papier"] },
  // Marketing digital (6-9)
  { dim: 2, q: "Avez-vous une présence digitale active (site web, réseaux sociaux) ?", options: ["Très active et optimisée", "Active mais perfectible", "Minimale", "Quasi absente"] },
  { dim: 2, q: "Utilisez-vous le marketing digital pour acquérir des clients ?", options: ["C'est notre canal principal", "Un canal parmi d'autres", "Très peu", "Pas du tout"] },
  { dim: 2, q: "Mesurez-vous le ROI de vos actions marketing digitales ?", options: ["Oui, avec précision", "Partiellement", "De manière vague", "Non"] },
  // Data (9-12)
  { dim: 3, q: "Comment exploitez-vous vos données commerciales et clients ?", options: ["Analytics avancés et BI", "Tableaux de bord basiques", "Analyses Excel manuelles", "Pas d'exploitation"] },
  { dim: 3, q: "Avez-vous une base de données clients structurée (CRM) ?", options: ["CRM complet et à jour", "CRM basique", "Fichier Excel", "Rien de structuré"] },
  { dim: 3, q: "Prenez-vous vos décisions stratégiques sur la base de données ?", options: ["Toujours", "Souvent", "Parfois", "Rarement/jamais"] },
  // Culture (12-15)
  { dim: 4, q: "Quel est le niveau de compétence digitale de vos équipes ?", options: ["Élevé, formation continue", "Bon, des bases solides", "Moyen, besoin de formation", "Faible"] },
  { dim: 4, q: "Vos équipes adoptent-elles facilement les nouveaux outils ?", options: ["Oui, culture d'innovation", "Généralement bien", "Avec résistance", "Très difficilement"] },
  { dim: 4, q: "Avez-vous un responsable ou une équipe dédiée au digital ?", options: ["Oui, une équipe structurée", "Un responsable dédié", "C'est partagé", "Non, personne"] },
  // IA (15-19)
  { dim: 5, q: "Utilisez-vous des outils d'IA dans votre organisation ?", options: ["Oui, intégrés aux processus", "En phase de test", "Non mais intéressé", "Non, pas du tout"] },
  { dim: 5, q: "Avez-vous identifié des cas d'usage IA pour votre activité ?", options: ["Oui, plusieurs déployés", "Oui, identifiés", "Vaguement", "Non"] },
  { dim: 5, q: "Votre direction considère-t-elle l'IA comme une priorité ?", options: ["Oui, c'est stratégique", "C'est en discussion", "Pas vraiment", "Non"] },
  { dim: 5, q: "Avez-vous les données nécessaires pour alimenter des outils IA ?", options: ["Oui, structurées", "Partiellement", "Données dispersées", "Non"] },
  { dim: 5, q: "Vos équipes sont-elles formées aux usages de l'IA ?", options: ["Oui", "Quelques-unes", "Non mais intéressées", "Non"] },
];

const DiagnosticDigital = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResults(true);
    }
  };

  // Calculate scores per dimension
  const dimScores = dimensions.map((_, dimIndex) => {
    const dimQuestions = questions.map((q, i) => ({ ...q, answerIndex: i })).filter(q => q.dim === dimIndex);
    const dimAnswers = dimQuestions.map(q => answers[q.answerIndex] ?? 0);
    if (dimAnswers.length === 0) return 0;
    return Math.round(dimAnswers.reduce((acc, a) => acc + (3 - a) * (100 / 3), 0) / dimAnswers.length);
  });
  const globalScore = Math.round(dimScores.reduce((a, b) => a + b, 0) / dimScores.length);

  const getColor = (s: number) => s >= 70 ? "bg-emerald-400" : s >= 40 ? "bg-accent" : "bg-destructive";
  const reset = () => { setCurrentQ(0); setAnswers([]); setShowResults(false); };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-12 lg:pb-16">
        <AuroraBackground grid intensity={1} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal>
            <Link
              to="/outils"
              className="group inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-accent"
            >
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Retour aux outils
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <span className="mt-8 mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Outil interactif
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <Monitor size={24} />
              </div>
              <h1 className="font-display text-3xl font-bold md:text-5xl">
                Diagnostic de <span className="text-aurora">Maturité Digitale</span>
              </h1>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-5 max-w-2xl text-foreground/55 leading-relaxed">
              20 questions pour évaluer votre maturité digitale sur 6 dimensions clés.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Diagnostic */}
      <section className="relative overflow-hidden bg-card/40 py-16 lg:py-24">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-2xl">
            {!showResults ? (
              <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="relative">
                  <div className="glass glow-border rounded-2xl p-6 md:p-8">
                    <div className="mb-3 flex items-center justify-between gap-3 text-sm text-foreground/55">
                      <span className="font-medium">Question {currentQ + 1} sur {questions.length}</span>
                      <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent ring-1 ring-accent/20">
                        {dimensions[questions[currentQ].dim]}
                      </span>
                    </div>
                    <div className="mb-10 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-2 rounded-full bg-accent shadow-glow transition-all"
                        style={{ width: `${(currentQ / questions.length) * 100}%` }}
                      />
                    </div>
                    <h2 className="mb-8 font-display text-xl font-bold md:text-2xl">{questions[currentQ].q}</h2>
                    <div className="space-y-3">
                      {questions[currentQ].options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleAnswer(i)}
                          className="group w-full rounded-xl border border-white/10 bg-white/[0.02] p-5 text-left text-sm font-medium text-foreground/80 transition-all hover:border-accent/50 hover:bg-accent/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <span className="flex items-center justify-between gap-3">
                            {opt}
                            <ArrowRight size={16} className="shrink-0 text-accent opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="mb-10 text-center">
                  <h2 className="mb-2 font-display text-3xl font-bold">
                    Score de <span className="text-brand">Maturité Digitale</span>
                  </h2>
                  <div className="my-6 font-display text-7xl font-bold text-aurora">
                    {globalScore}<span className="text-2xl text-foreground/50">/100</span>
                  </div>
                </div>

                <div className="relative mb-10">
                  <div className="glass glow-border space-y-5 rounded-2xl p-6 md:p-8">
                    {dimensions.map((dim, i) => (
                      <div key={i}>
                        <div className="mb-1.5 flex justify-between text-sm">
                          <span className="font-medium text-foreground/80">{dim}</span>
                          <span className="font-bold text-foreground">{dimScores[i]}/100</span>
                        </div>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-3 rounded-full transition-all ${getColor(dimScores[i])}`}
                            style={{ width: `${dimScores[i]}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mb-10">
                  <div className="glass glow-border rounded-2xl p-6 md:p-8">
                    <h3 className="mb-5 font-display text-lg font-bold">Axes prioritaires d'amélioration</h3>
                    <div className="space-y-3">
                      {dimScores.map((s, i) => ({ score: s, dim: dimensions[i] })).sort((a, b) => a.score - b.score).slice(0, 3).map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                          <span className="text-sm text-foreground/55">
                            <strong className="text-foreground">{item.dim}</strong> — Score: {item.score}/100. Priorité d'amélioration élevée.
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <MagneticButton>
                    <Link
                      to="/contact"
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                    >
                      Plan d'action personnalisé
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </MagneticButton>
                  <button
                    onClick={reset}
                    className="group inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-semibold text-foreground transition-all hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <RotateCcw size={18} className="transition-transform group-hover:-rotate-180" /> Refaire le diagnostic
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

export default DiagnosticDigital;
