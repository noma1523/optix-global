import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, Zap, FileText, Monitor, BarChart3, Calculator, BookOpen,
  Shield, MessageSquareQuote, ChevronRight
} from "lucide-react";
import AuroraBackground from "@/components/effects/AuroraBackground";
import VideoBackground from "@/components/effects/VideoBackground";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import MagneticButton from "@/components/effects/MagneticButton";

const toolLinks = [
  "/outils/audit-automatisation",
  "/outils/business-plan",
  "/outils/diagnostic-digital",
  "/outils/dashboard-financier",
  "/outils/calculateur-roi",
  "/outils/guide-strategique",
];

const tools = [
  {
    num: "01",
    icon: Zap,
    title: "Audit d'Automatisation",
    tagline: "Découvrez combien de temps vous perdez chaque semaine.",
    intro: "La plupart des dirigeants sous-estiment massivement le temps que leurs équipes consacrent à des tâches répétitives et automatisables.",
    items: [
      "Une cartographie des tâches automatisables dans votre organisation",
      "Une estimation du temps perdu chaque semaine en tâches manuelles",
      "Un score global d'automatisation de votre entreprise",
      "Une liste priorisée des processus à automatiser en premier",
      "Des recommandations concrètes adaptées à votre secteur",
    ],
    how: "Répondez à 15 questions simples sur vos opérations quotidiennes. En moins de 10 minutes, vous recevez un rapport personnalisé.",
    audience: "Dirigeants, responsables opérationnels, managers souhaitant identifier des gains rapides de productivité.",
    cta: "Accéder à l'audit gratuit",
  },
  {
    num: "02",
    icon: FileText,
    title: "Générateur de Business Plan",
    tagline: "Structurez votre projet avec un cadre professionnel.",
    intro: "Un business plan solide est le fondement de toute entreprise ambitieuse. Notre générateur vous guide étape par étape.",
    items: [
      "Un business plan structuré en sections clés",
      "Des suggestions intelligentes basées sur votre secteur d'activité",
      "Un document exportable et personnalisable",
      "Des conseils intégrés à chaque étape",
    ],
    how: "Renseignez les informations essentielles sur votre projet. Notre système génère automatiquement une première version structurée.",
    audience: "Entrepreneurs en phase de lancement, startups cherchant des financements.",
    cta: "Générer mon business plan",
  },
  {
    num: "03",
    icon: Monitor,
    title: "Diagnostic de Maturité Digitale",
    tagline: "Où en est vraiment votre entreprise sur le plan digital ?",
    intro: "Ce diagnostic évalue votre niveau de maturité numérique sur six dimensions clés.",
    items: [
      "Un score de maturité digitale sur 100, décomposé par dimension",
      "Une analyse de vos forces et lacunes digitales actuelles",
      "Un benchmark par rapport à votre secteur d'activité",
      "Une feuille de route personnalisée avec les priorités",
      "Des ressources recommandées pour progresser",
    ],
    dimensions: [
      "Infrastructure technologique",
      "Digitalisation des processus internes",
      "Présence et marketing digital",
      "Utilisation des données et analytics",
      "Culture et compétences digitales des équipes",
      "Intégration de l'intelligence artificielle",
    ],
    how: "Un questionnaire de 20 questions couvrant les six dimensions. Résultat immédiat.",
    audience: "Dirigeants souhaitant lancer une transformation digitale, DSI.",
    cta: "Démarrer le diagnostic",
  },
  {
    num: "04",
    icon: BarChart3,
    title: "Tableau de Bord Financier Template",
    tagline: "Pilotez votre santé financière comme un professionnel.",
    intro: "Ce template vous donne une visibilité immédiate sur les indicateurs qui comptent vraiment.",
    items: [
      "Un tableau de bord prêt à l'emploi avec les KPIs financiers essentiels",
      "Des visualisations claires : revenus, dépenses, marges, trésorerie",
      "Un suivi mensuel automatisé",
      "Des alertes intégrées pour signaler les déviations",
      "Un guide d'utilisation pas à pas",
    ],
    kpis: "CA mensuel et cumulé, coûts fixes et variables, marge brute et nette, trésorerie, point mort, budget vs réel.",
    how: "Téléchargez le fichier, entrez vos données. Le tableau de bord se met à jour automatiquement.",
    audience: "Dirigeants de PME, entrepreneurs, responsables financiers.",
    cta: "Télécharger le template gratuit",
  },
  {
    num: "05",
    icon: Calculator,
    title: "Calculateur de ROI de l'Automatisation",
    tagline: "Chiffrez le retour sur investissement avant de vous lancer.",
    intro: "Ce calculateur vous permet de quantifier précisément les gains potentiels de l'automatisation.",
    items: [
      "Une estimation du temps récupéré chaque semaine",
      "La valeur financière de ce temps",
      "Le délai de retour sur investissement",
      "Une comparaison des gains selon les processus priorisés",
      "Un résumé exécutif à partager avec votre direction",
    ],
    how: "Renseignez le nombre de collaborateurs, tâches, temps et coût horaire. Projection instantanée sur 12 mois.",
    audience: "Dirigeants, responsables opérationnels justifiant un investissement technologique.",
    cta: "Calculer mon ROI",
  },
  {
    num: "06",
    icon: BookOpen,
    title: "Guide de Structuration Stratégique",
    tagline: "Construisez votre stratégie de croissance en 7 étapes.",
    intro: "Ce guide pratique vous accompagne dans la construction d'une stratégie claire et actionnable.",
    items: [
      "Un guide PDF de 30 pages avec exercices pratiques",
      "Les 7 étapes essentielles de la construction stratégique",
      "Des templates de matrices stratégiques : SWOT, PESTEL, canvas",
      "Des questions directrices pour chaque étape",
      "Des exemples concrets tirés du contexte africain",
    ],
    steps: [
      "Clarifier votre vision et votre ambition",
      "Analyser votre environnement interne et externe",
      "Définir votre positionnement unique",
      "Identifier vos axes de croissance prioritaires",
      "Traduire la stratégie en objectifs mesurables",
      "Construire votre plan d'action trimestriel",
      "Mettre en place votre système de suivi",
    ],
    how: "",
    audience: "Dirigeants en phase de réflexion stratégique, fondateurs structurant leur entreprise.",
    cta: "Télécharger le guide gratuit",
  },
];

const usageSteps = [
  { title: "Commencez par le diagnostic", desc: "Évaluez votre situation actuelle. Le Diagnostic de Maturité Digitale et l'Audit d'Automatisation vous donnent une image claire et honnête de votre point de départ." },
  { title: "Identifiez vos priorités", desc: "Les résultats de vos diagnostics vous indiqueront naturellement où se trouvent les gains les plus rapides et les plus importants pour votre organisation." },
  { title: "Structurez votre plan", desc: "Utilisez le Guide de Structuration Stratégique et le Générateur de Business Plan pour formaliser votre vision et votre feuille de route." },
  { title: "Pilotez vos résultats", desc: "Déployez le Tableau de Bord Financier pour suivre l'impact de vos actions et prendre des décisions basées sur des données réelles." },
  { title: "Passez à l'étape supérieure", desc: "Vous voyez le potentiel de transformation ? C'est le moment de parler à notre équipe pour aller plus loin ensemble." },
];

const testimonials = [
  {
    quote: "L'audit d'automatisation nous a révélé que nos équipes perdaient plus de 25 heures par semaine sur des tâches qui pouvaient être totalement automatisées. En trois mois avec Optix Global, ce temps a été récupéré et réorienté vers la croissance.",
    author: "Directeur Général",
    company: "Entreprise de services financiers",
  },
  {
    quote: "Le diagnostic de maturité digitale nous a donné un langage commun pour parler de transformation au sein de notre comité de direction. C'était exactement ce qu'il nous fallait pour aligner tout le monde.",
    author: "DG",
    company: "Groupe de distribution",
  },
  {
    quote: "Le template de tableau de bord financier a changé notre manière de piloter l'entreprise. Pour la première fois, nous avions une vision claire et en temps réel de notre situation financière.",
    author: "Fondateur",
    company: "Startup agritech",
  },
];

const whyQuestions = [
  "Par où commencer ?",
  "Quels sont mes processus les plus inefficaces ?",
  "Mon entreprise est-elle prête pour la digitalisation ?",
  "Comment structurer ma stratégie de croissance ?",
  "Où vont vraiment mes ressources financières ?",
];

const OutilsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden noise pt-40 pb-24 lg:pt-48 lg:pb-32">
        <VideoBackground src="/videos/circuit-board.mp4" poster="/videos/posters/circuit-board.png" focus="left" overlay={0.5} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="max-w-3xl">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Outils gratuits
            </span>
            <h1 className="mb-6 font-display text-4xl font-light leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              Outils Stratégiques <span className="text-aurora font-medium">Gratuits</span>
            </h1>
            <p className="max-w-2xl text-base font-light leading-relaxed text-foreground/60 md:text-lg">
              Des ressources concrètes pour commencer votre transformation dès aujourd'hui. Chez Optix Global,
              nous croyons que chaque dirigeant africain mérite d'avoir accès à des outils de qualité professionnelle —
              sans avoir à débourser un centime pour commencer.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Pourquoi ces outils */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-center font-display text-3xl md:text-5xl">
              Pourquoi ces <span className="text-brand">outils</span> ?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-relaxed text-foreground/55">
              Nous avons accompagné des dizaines d'organisations africaines et nous avons constaté que les mêmes
              questions reviennent systématiquement au début de chaque transformation :
            </p>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {whyQuestions.map((q, i) => (
                <Reveal key={i} delay={i * 0.05} className="h-full">
                  <div className="glass glow-border flex h-full items-center gap-3 rounded-2xl p-5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <ChevronRight size={16} />
                    </div>
                    <span className="text-sm font-medium text-foreground/80">{q}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6 Outils */}
      {tools.map((tool, i) => (
        <section
          key={i}
          className={`relative overflow-hidden py-24 lg:py-32 ${i % 2 === 1 ? "bg-card/40" : ""}`}
        >
          <div className="container relative z-10 mx-auto px-6">
            <Reveal className="mx-auto max-w-4xl">
              <TiltCard className="group" max={4}>
                <div className="glass glow-border relative overflow-hidden rounded-3xl p-8 md:p-12">
                  {/* Header */}
                  <div className="mb-8 flex items-start gap-6">
                    <span className="shrink-0 font-display text-6xl font-light leading-none text-foreground/10 md:text-7xl">
                      {tool.num}
                    </span>
                    <div>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 text-accent ring-1 ring-accent/20">
                        <tool.icon size={22} />
                      </div>
                      <h2 className="mb-2 font-display text-2xl md:text-4xl">{tool.title}</h2>
                      <p className="font-display text-lg text-accent md:text-xl">{tool.tagline}</p>
                    </div>
                  </div>

                  <p className="mb-8 text-base leading-relaxed text-foreground/60">{tool.intro}</p>

                  {/* Ce que vous obtenez */}
                  <h3 className="mb-4 font-display text-lg">Ce que vous obtenez :</h3>
                  <div className="mb-8 space-y-3">
                    {tool.items.map((item, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                        <span className="text-sm leading-relaxed text-foreground/60">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Dimensions / Steps / KPIs si applicable */}
                  {"dimensions" in tool && tool.dimensions && (
                    <div className="mb-8 rounded-2xl border-l-2 border-accent bg-accent/5 p-6">
                      <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                        Les 6 dimensions évaluées
                      </h4>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {tool.dimensions.map((d, j) => (
                          <div key={j} className="flex items-center gap-2 text-sm text-foreground/60">
                            <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            {d}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {"steps" in tool && tool.steps && (
                    <div className="mb-8 rounded-2xl border-l-2 border-[hsl(var(--aurora-cyan))] bg-[hsl(var(--aurora-cyan)/0.06)] p-6">
                      <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(var(--aurora-cyan))]">
                        Les 7 étapes couvertes
                      </h4>
                      <div className="space-y-2">
                        {tool.steps.map((s, j) => (
                          <div key={j} className="flex items-center gap-3 text-sm text-foreground/60">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-xs font-bold text-accent ring-1 ring-accent/20">
                              {j + 1}
                            </span>
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {"kpis" in tool && tool.kpis && (
                    <div className="mb-8 rounded-2xl border-l-2 border-accent bg-accent/5 p-6">
                      <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                        Indicateurs inclus
                      </h4>
                      <p className="text-sm leading-relaxed text-foreground/60">{tool.kpis}</p>
                    </div>
                  )}

                  {/* How + Audience */}
                  <div className="mb-8 grid gap-4 md:grid-cols-2">
                    {tool.how && (
                      <div className="glass rounded-2xl border border-white/10 p-6">
                        <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                          Comment ça fonctionne
                        </h4>
                        <p className="text-sm leading-relaxed text-foreground/60">{tool.how}</p>
                      </div>
                    )}
                    <div className="glass rounded-2xl border border-white/10 p-6">
                      <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(var(--aurora-cyan))]">
                        Idéal pour
                      </h4>
                      <p className="text-sm leading-relaxed text-foreground/60">{tool.audience}</p>
                    </div>
                  </div>

                  {/* CTA */}
                  <MagneticButton>
                    <Link
                      to={toolLinks[i]}
                      className="group/cta inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                    >
                      {tool.cta}
                      <ArrowRight size={18} className="transition-transform group-hover/cta:translate-x-1" />
                    </Link>
                  </MagneticButton>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Comment utiliser ces outils */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Mode d'emploi
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              Comment <span className="text-brand">utiliser</span> ces outils
            </h2>
          </Reveal>
          <div className="mx-auto max-w-3xl space-y-5">
            {usageSteps.map((step, i) => (
              <Reveal key={i} delay={i * 0.08} x={-20}>
                <div className="glass glow-border flex gap-5 rounded-2xl p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 font-display text-sm font-bold text-accent ring-1 ring-accent/20">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 font-display text-lg">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Témoignages
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              Ils ont utilisé <span className="text-brand">nos outils</span>
            </h2>
          </Reveal>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.1} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border flex h-full flex-col rounded-2xl p-7">
                    <MessageSquareQuote size={24} className="mb-4 text-accent" />
                    <p className="mb-6 flex-1 text-sm italic leading-relaxed text-foreground/60">
                      « {t.quote} »
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-foreground/90">{t.author}</p>
                      <p className="text-xs text-foreground/45">{t.company}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sécurité */}
      <section className="relative overflow-hidden bg-card/40 py-16">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl">
            <div className="glass glow-border flex items-center gap-5 rounded-2xl p-7">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 text-accent ring-1 ring-accent/20">
                <Shield size={26} />
              </div>
              <div>
                <h3 className="mb-1 font-display text-lg">Vos données sont en sécurité</h3>
                <p className="text-sm leading-relaxed text-foreground/55">
                  Les données que vous renseignez dans nos outils sont utilisées uniquement pour générer vos résultats personnalisés.
                  Elles ne sont jamais vendues, partagées avec des tiers ou utilisées à des fins commerciales sans votre consentement explicite.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <AuroraBackground intensity={0.8} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl md:text-5xl">
              Vous voulez aller <span className="text-aurora">plus loin</span> ?
            </h2>
            <p className="mb-4 text-base leading-relaxed text-foreground/60 md:text-lg">
              Ces outils sont un excellent point de départ. Mais la véritable transformation nécessite un accompagnement
              personnalisé, une expertise sectorielle et une exécution rigoureuse.
            </p>
            <p className="mb-10 text-sm leading-relaxed text-foreground/55">
              Ce premier échange est <strong className="text-foreground">gratuit</strong>. Il dure <strong className="text-foreground">45 minutes</strong>.
              Et il pourrait changer la trajectoire de votre entreprise.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <MagneticButton>
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                >
                  Réserver mon diagnostic gratuit
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground"
                >
                  Découvrir nos services
                </Link>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OutilsPage;
