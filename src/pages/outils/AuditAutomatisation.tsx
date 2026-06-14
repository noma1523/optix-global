import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, CheckCircle2, Zap, RotateCcw } from "lucide-react";
import AuroraBackground from "@/components/effects/AuroraBackground";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import MagneticButton from "@/components/effects/MagneticButton";

const questions = [
  { q: "Combien de temps vos équipes passent-elles à saisir manuellement des données chaque jour ?", options: ["Moins de 30 min", "30 min à 1h", "1h à 3h", "Plus de 3h"] },
  { q: "Vos factures sont-elles générées et envoyées automatiquement ?", options: ["Oui, entièrement", "Partiellement", "Non, c'est manuel", "Nous n'avons pas de système"] },
  { q: "Comment gérez-vous les relances clients impayées ?", options: ["Automatiquement", "Partiellement automatisé", "Manuellement par email", "Pas de suivi systématique"] },
  { q: "Vos rapports de performance sont-ils générés automatiquement ?", options: ["Oui, en temps réel", "Hebdomadairement", "Manuellement quand demandé", "Nous n'avons pas de rapports"] },
  { q: "Comment vos équipes partagent-elles l'information en interne ?", options: ["Plateforme collaborative", "Email + fichiers partagés", "Principalement par email", "Pas de système structuré"] },
  { q: "Quel est votre processus d'onboarding des nouveaux employés ?", options: ["Automatisé et structuré", "Partiellement structuré", "Informel et manuel", "Inexistant"] },
  { q: "Comment suivez-vous les tâches et projets de vos équipes ?", options: ["Outil de gestion de projet", "Tableur Excel/Sheets", "Email et réunions", "Pas de suivi formel"] },
  { q: "Vos processus de recrutement sont-ils digitalisés ?", options: ["Entièrement", "Partiellement", "Très peu", "Pas du tout"] },
  { q: "Comment collectez-vous les feedbacks de vos clients ?", options: ["Système automatisé", "Enquêtes manuelles", "De manière informelle", "Nous ne le faisons pas"] },
  { q: "Quelle est votre capacité à analyser vos données commerciales ?", options: ["Dashboard en temps réel", "Analyses périodiques", "Analyses occasionnelles", "Pas d'analyse"] },
  { q: "Combien de logiciels/outils différents utilisez-vous au quotidien ?", options: ["1-3 intégrés", "4-6 partiellement connectés", "7-10 non connectés", "Trop nombreux à compter"] },
  { q: "Vos processus de validation/approbation sont-ils numérisés ?", options: ["Oui, workflow digital", "Partiellement", "Non, signatures papier", "Pas de processus formel"] },
  { q: "Combien de fois par semaine vos équipes refont-elles un travail déjà fait ?", options: ["Rarement", "1-2 fois", "3-5 fois", "Quotidiennement"] },
  { q: "Utilisez-vous l'IA dans vos opérations actuelles ?", options: ["Oui, intégrée", "En phase de test", "Non mais intéressé", "Non, pas du tout"] },
  { q: "Quel est le plus grand frein à votre productivité ?", options: ["Manque d'outils", "Processus trop manuels", "Manque de compétences", "Résistance au changement"] },
];

const getScoreLabel = (score: number) => {
  if (score >= 80) return { label: "Excellent", color: "text-green-400", desc: "Votre entreprise est très bien automatisée. Quelques optimisations ciblées peuvent encore améliorer votre performance." };
  if (score >= 60) return { label: "Bon", color: "text-accent", desc: "Vous avez une base solide. Plusieurs opportunités d'automatisation peuvent significativement améliorer votre productivité." };
  if (score >= 40) return { label: "Moyen", color: "text-[hsl(var(--aurora-cyan))]", desc: "Des gains importants sont possibles. L'automatisation de vos processus clés pourrait transformer votre productivité." };
  if (score >= 20) return { label: "Faible", color: "text-orange-400", desc: "Votre entreprise a un potentiel d'automatisation très élevé. Des changements rapides pourraient avoir un impact immédiat." };
  return { label: "Critique", color: "text-destructive", desc: "Votre organisation fonctionne de manière très manuelle. Une transformation est urgente pour rester compétitif." };
};

const recommendations = [
  { min: 0, max: 30, items: ["Audit complet de vos processus opérationnels", "Mise en place d'un outil de gestion de projet", "Automatisation de la facturation et des relances", "Formation des équipes aux outils digitaux de base", "Digitalisation des flux d'approbation"] },
  { min: 31, max: 60, items: ["Intégration de vos outils existants via n8n ou Zapier", "Mise en place de tableaux de bord automatisés", "Création de workflows de reporting automatique", "Automatisation du processus d'onboarding", "Exploration des agents IA pour le support"] },
  { min: 61, max: 100, items: ["Déploiement d'agents IA pour l'analyse de données", "Automatisation avancée avec IA générative", "Optimisation fine des workflows existants", "Mise en place d'analytics prédictifs", "Veille technologique pour innovations émergentes"] },
];

const AuditAutomatisation = () => {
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

  const score = Math.round(answers.reduce((acc, a) => acc + (3 - a) * (100 / 3 / questions.length), 0));
  const scoreInfo = getScoreLabel(score);
  const hoursLost = Math.round((100 - score) * 0.4);
  const recs = recommendations.find(r => score >= r.min && score <= r.max)?.items || [];

  const reset = () => { setCurrentQ(0); setAnswers([]); setShowResults(false); };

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
              Outil interactif
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <Zap size={24} />
              </div>
              <h1 className="font-display text-3xl md:text-5xl">
                Audit d&apos;<span className="text-brand">Automatisation</span>
              </h1>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-foreground/55 leading-relaxed">
              Répondez à 15 questions pour découvrir votre score d&apos;automatisation et vos opportunités d&apos;optimisation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Questionnaire / Résultats */}
      <section className="relative overflow-hidden py-16 lg:py-20">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-2xl">
            {!showResults ? (
              <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="glass glow-border rounded-2xl p-6 md:p-8">
                  {/* Progress */}
                  <div className="mb-2 flex items-center justify-between text-sm text-foreground/55">
                    <span>Question {currentQ + 1} sur {questions.length}</span>
                    <span className="font-display text-accent">{Math.round(((currentQ) / questions.length) * 100)}%</span>
                  </div>
                  <div className="mb-10 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-accent shadow-glow transition-all" style={{ width: `${(currentQ / questions.length) * 100}%` }} />
                  </div>

                  <h2 className="mb-8 font-display text-xl md:text-2xl">{questions[currentQ].q}</h2>
                  <div className="space-y-3">
                    {questions[currentQ].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 text-left text-sm font-medium text-foreground/85 transition-all hover:border-accent/50 hover:bg-accent/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>{opt}</span>
                        <ArrowRight size={16} className="shrink-0 text-accent opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="mb-10 text-center">
                  <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                    Résultats
                  </span>
                  <h2 className="font-display text-3xl">Votre Score d&apos;Automatisation</h2>
                  <div className={`my-6 font-display text-7xl font-bold ${scoreInfo.color}`}>{score}<span className="text-2xl text-foreground/40">/100</span></div>
                  <span className={`font-display text-xl font-bold ${scoreInfo.color}`}>{scoreInfo.label}</span>
                  <p className="mt-4 leading-relaxed text-foreground/55">{scoreInfo.desc}</p>
                </div>

                <div className="mb-10 grid gap-6 md:grid-cols-2">
                  <TiltCard className="group h-full" max={8}>
                    <div className="glass glow-border h-full rounded-2xl p-6">
                      <p className="mb-1 text-sm text-foreground/55">Temps perdu estimé par semaine</p>
                      <p className="font-display text-3xl font-bold text-destructive">{hoursLost}h</p>
                    </div>
                  </TiltCard>
                  <TiltCard className="group h-full" max={8}>
                    <div className="glass glow-border h-full rounded-2xl p-6">
                      <p className="mb-1 text-sm text-foreground/55">Potentiel d&apos;automatisation</p>
                      <p className="font-display text-3xl font-bold text-accent">{100 - score}%</p>
                    </div>
                  </TiltCard>
                </div>

                <div className="glass glow-border mb-10 rounded-2xl p-6 md:p-8">
                  <h3 className="mb-5 font-display text-lg">Recommandations prioritaires</h3>
                  <div className="space-y-3">
                    {recs.map((r, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                        <span className="text-sm text-foreground/70">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <MagneticButton>
                    <Link
                      to="/contact"
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                    >
                      Discuter avec un expert
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </MagneticButton>
                  <button
                    onClick={reset}
                    className="group inline-flex items-center justify-center gap-3 rounded-full glass px-8 py-4 text-sm font-semibold uppercase tracking-wider text-foreground transition-all hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <RotateCcw size={18} className="transition-transform group-hover:-rotate-45" /> Refaire l&apos;audit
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

export default AuditAutomatisation;
