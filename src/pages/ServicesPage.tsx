import { Suspense, lazy } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import MagneticButton from "@/components/effects/MagneticButton";
import AuroraBackground from "@/components/effects/AuroraBackground";
import VideoBackground from "@/components/effects/VideoBackground";
import { motion, useReducedMotion } from "framer-motion";
import { Monitor, Bot, LineChart, Settings, DollarSign, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Globe3D = lazy(() => import("@/components/effects/Globe3D"));

/** Static CSS orb used while the WebGL globe loads or under reduced motion. */
const GlobeFallback = () => (
  <div className="relative h-full w-full">
    <div className="absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,hsl(var(--accent)/0.35),transparent_60%)] blur-2xl" />
    <div className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30" />
    <div className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[hsl(var(--aurora-cyan)/0.2)]" />
  </div>
);

const services = [
  {
    num: "01",
    icon: Monitor,
    title: "Transformation Digitale",
    tagline: "Passez à l'ère numérique. Définitivement.",
    intro: "La transformation digitale n'est pas un projet ponctuel — c'est un changement de fond dans la manière dont votre entreprise fonctionne, communique et crée de la valeur. Nous vous accompagnons pas à pas dans cette transition, sans disruption brutale, avec des résultats visibles à chaque étape.",
    items: [
      { title: "Digitalisation des processus métier", desc: "Nous cartographions l'ensemble de vos processus internes et les transformons en flux numériques efficaces, traçables et optimisables." },
      { title: "Modernisation organisationnelle", desc: "Restructuration des équipes, des outils collaboratifs et des modes de travail pour s'adapter aux exigences du monde digital." },
      { title: "Optimisation des systèmes internes", desc: "Audit et refonte de vos systèmes d'information, ERP, CRM et outils de gestion pour maximiser leur efficacité." },
      { title: "Migration et intégration technologique", desc: "Transition en douceur vers des plateformes modernes, avec interconnexion de tous vos outils pour une vision unifiée de votre activité." },
    ],
    result: "Une organisation plus agile, plus réactive et capable d'évoluer rapidement face aux changements du marché.",
    audience: "Entreprises en croissance, structures traditionnelles souhaitant se moderniser, organisations avec des processus encore très manuels.",
  },
  {
    num: "02",
    icon: Bot,
    title: "Automatisation & Intelligence Artificielle",
    tagline: "Libérez vos équipes. Multipliez votre capacité.",
    intro: "L'automatisation intelligente permet à votre entreprise de faire plus, avec les mêmes ressources. En éliminant les tâches répétitives et chronophages, vos équipes se concentrent sur ce qui crée vraiment de la valeur. L'IA va encore plus loin en anticipant, en analysant et en agissant en votre nom.",
    items: [
      { title: "Conception de workflows automatisés", desc: "Identification et automatisation de vos processus répétitifs : facturation, relances, reporting, onboarding, gestion des données et bien plus." },
      { title: "Création d'agents intelligents", desc: "Développement d'assistants IA capables de traiter des demandes, analyser des données et déclencher des actions de manière autonome." },
      { title: "Intégration d'outils spécialisés", desc: "Déploiement et interconnexion de solutions comme n8n, Notion, ClickUp, Zapier et d'autres plateformes d'automatisation adaptées à votre contexte." },
      { title: "Réduction des tâches manuelles", desc: "Audit de vos opérations pour identifier tout ce qui peut être automatisé et gain de temps mesurable pour vos équipes." },
      { title: "IA générative appliquée", desc: "Intégration d'outils d'IA générative dans vos processus de création de contenu, d'analyse et de prise de décision." },
    ],
    result: "Jusqu'à 80% de réduction des tâches manuelles, une productivité multipliée et une capacité opérationnelle démultipliée sans augmenter les coûts fixes.",
    audience: "Toute entreprise avec des opérations répétitives, des équipes surchargées ou souhaitant scaler sans recruter massivement.",
  },
  {
    num: "03",
    icon: LineChart,
    title: "Stratégie d'Entreprise",
    tagline: "Voyez loin. Avancez avec précision.",
    intro: "Une belle vision sans stratégie n'est qu'un rêve. Une stratégie sans exécution n'est qu'un document. Chez Optix Global, nous travaillons les deux : nous co-construisons avec vous une stratégie claire, réaliste et actionnable, puis nous vous accompagnons dans sa mise en œuvre.",
    items: [
      { title: "Analyse stratégique approfondie", desc: "Diagnostic complet de votre positionnement, de votre environnement concurrentiel, de vos forces et de vos vulnérabilités (SWOT, analyse sectorielle, benchmark)." },
      { title: "Optimisation du modèle économique", desc: "Revue et restructuration de votre business model pour maximiser la création de valeur, améliorer les marges et identifier de nouvelles sources de revenus." },
      { title: "Structuration de la croissance", desc: "Définition de feuilles de route claires avec des jalons mesurables, des priorités bien définies et des ressources alignées sur vos ambitions." },
      { title: "Planification stratégique", desc: "Construction de plans stratégiques à court, moyen et long terme avec des indicateurs de suivi précis." },
      { title: "Business plans et levées de fonds", desc: "Rédaction de business plans solides, modèles financiers et supports de présentation pour convaincre partenaires et investisseurs." },
    ],
    result: "Une direction claire, des décisions mieux éclairées et une organisation alignée derrière une vision commune.",
    audience: "Dirigeants souhaitant structurer leur croissance, startups cherchant à lever des fonds, entreprises en phase de pivot ou d'expansion.",
  },
  {
    num: "04",
    icon: Settings,
    title: "Optimisation Opérationnelle",
    tagline: "Faites mieux avec ce que vous avez.",
    intro: "L'inefficacité opérationnelle coûte cher — en temps, en argent et en énergie. Souvent, les plus grandes opportunités de performance se cachent dans les processus du quotidien. Optix Global vous aide à les identifier, les corriger et les piloter avec précision.",
    items: [
      { title: "Audit et cartographie des processus", desc: "Analyse détaillée de vos flux opérationnels pour identifier les goulots d'étranglement, les redondances et les pertes de valeur." },
      { title: "Réingénierie des processus", desc: "Refonte des méthodes de travail pour les rendre plus fluides, plus rapides et plus fiables." },
      { title: "Mise en place de KPIs", desc: "Définition d'indicateurs clés de performance pertinents et construction de tableaux de bord opérationnels pour piloter votre activité en temps réel." },
      { title: "Gestion de projet et outils collaboratifs", desc: "Déploiement de systèmes de gestion de projet (ClickUp, Notion) pour améliorer la coordination des équipes et le suivi des tâches." },
      { title: "Formation et conduite du changement", desc: "Accompagnement de vos équipes dans l'adoption des nouvelles méthodes et outils pour garantir une transformation durable." },
    ],
    result: "Des opérations plus fluides, des coûts réduits, des équipes plus efficaces et une visibilité totale sur la performance de votre organisation.",
    audience: "Entreprises en croissance rapide, organisations avec des problèmes de coordination, structures souhaitant améliorer leur rentabilité sans changer de marché.",
  },
  {
    num: "05",
    icon: DollarSign,
    title: "Performance Financière",
    tagline: "Comprenez vos chiffres. Prenez les bonnes décisions.",
    intro: "La performance financière n'est pas réservée aux grandes entreprises. Chez Optix Global, nous mettons à la portée de toutes les organisations les outils et méthodes qui permettent de piloter la santé financière avec clarté et d'optimiser chaque euro investi.",
    items: [
      { title: "Création de tableaux de bord financiers", desc: "Conception d'outils de pilotage visuels et intelligents qui donnent une vision claire et instantanée de votre santé financière : trésorerie, rentabilité, marges, dépenses." },
      { title: "Analyse de rentabilité", desc: "Identification de vos produits, services, clients et canaux les plus rentables pour concentrer vos ressources là où elles créent le plus de valeur." },
      { title: "Optimisation budgétaire", desc: "Revue de vos structures de coûts, identification des dépenses superflues et réallocation stratégique des ressources." },
      { title: "Modélisation financière", desc: "Construction de modèles prévisionnels robustes pour anticiper les scénarios futurs et préparer vos décisions stratégiques." },
      { title: "Suivi des performances financières", desc: "Mise en place de processus de reporting réguliers pour suivre l'évolution de vos indicateurs financiers clés et réagir rapidement." },
    ],
    result: "Une maîtrise totale de votre situation financière, une meilleure allocation des ressources et une capacité accrue à financer votre croissance.",
    audience: "PME, startups, dirigeants sans direction financière dédiée, entreprises souhaitant professionnaliser leur gestion financière.",
  },
];

const tools = [
  { category: "Automatisation & Workflows", items: "n8n, Zapier, Make" },
  { category: "Gestion de projet & Collaboration", items: "Notion, ClickUp, Airtable" },
  { category: "Intelligence Artificielle", items: "GPT, Claude, agents IA sur mesure" },
  { category: "Dashboards & Reporting", items: "Power BI, Looker Studio, tableaux de bord personnalisés" },
  { category: "CRM & Relation Client", items: "HubSpot, intégrations sur mesure" },
];

const ServicesPage = () => {
  const reduce = useReducedMotion();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-32 pb-20 noise">
        {/* Cinematic globe/network video backdrop */}
        <VideoBackground
          src="/videos/globe-network.mp4"
          poster="/videos/posters/globe-network.png"
          focus="left"
          overlay={0.5}
        />

        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-3xl"
          >
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Nos Services
            </span>
            <h1 className="mb-6 font-display text-4xl font-light leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              Cinq expertises. Une seule mission&nbsp;: <span className="text-aurora font-medium">transformer</span> votre entreprise.
            </h1>
            <p className="max-w-xl text-base font-light leading-relaxed text-foreground/60 md:text-lg">
              Chez Optix Global, chaque service est conçu pour répondre à un défi concret que vivent les entreprises africaines aujourd'hui. Nous n'appliquons pas des recettes génériques — nous construisons des solutions sur mesure, alignées sur vos réalités, vos objectifs et votre secteur.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative overflow-hidden border-y border-white/5 bg-card/40 py-20">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="text-lg leading-relaxed text-foreground/70">
              Nous combinons stratégie, technologie et intelligence artificielle pour offrir un accompagnement
              complet et cohérent. Que vous cherchiez à digitaliser vos opérations, automatiser vos processus,
              affiner votre stratégie ou améliorer votre rentabilité, Optix Global est le partenaire qu'il vous faut.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services détaillés */}
      {services.map((service, i) => (
        <section
          key={i}
          id={`service-${service.num}`}
          className={`relative overflow-hidden py-24 lg:py-32 ${i % 2 === 1 ? "bg-card/40" : ""}`}
        >
          <div className="container relative z-10 mx-auto px-6">
            <div className="mx-auto max-w-4xl">
              {/* Header */}
              <Reveal>
                <div className="mb-8 flex items-start gap-6">
                  <span className="font-display text-6xl font-light leading-none text-foreground/10 md:text-7xl">
                    {service.num}
                  </span>
                  <div>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <service.icon size={22} />
                    </div>
                    <h2 className="mb-2 font-display text-3xl md:text-4xl">{service.title}</h2>
                    <p className="font-display text-xl font-medium text-brand">{service.tagline}</p>
                  </div>
                </div>
              </Reveal>

              {/* Intro */}
              <Reveal delay={0.05}>
                <p className="mb-10 text-lg leading-relaxed text-foreground/60">{service.intro}</p>
              </Reveal>

              {/* What we do */}
              <Reveal delay={0.1}>
                <h3 className="mb-6 font-display text-xl text-foreground">Ce que nous faisons :</h3>
              </Reveal>
              <div className="mb-10 space-y-4">
                {service.items.map((item, j) => (
                  <Reveal key={j} delay={j * 0.05} x={-16}>
                    <TiltCard className="group" max={5}>
                      <div className="glass glow-border flex gap-4 rounded-2xl p-5 md:p-6">
                        <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent" />
                        <div>
                          <h4 className="mb-1 font-display text-base text-foreground">{item.title}</h4>
                          <p className="text-sm leading-relaxed text-foreground/55">{item.desc}</p>
                        </div>
                      </div>
                    </TiltCard>
                  </Reveal>
                ))}
              </div>

              {/* Result & Audience */}
              <div className="grid gap-5 md:grid-cols-2">
                <Reveal>
                  <div className="glass glow-border h-full rounded-2xl border-l-2 border-l-accent p-6">
                    <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Résultat attendu</h4>
                    <p className="text-sm leading-relaxed text-foreground/60">{service.result}</p>
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <div className="glass glow-border h-full rounded-2xl border-l-2 border-l-[hsl(var(--aurora-cyan))] p-6">
                    <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(var(--aurora-cyan))]">Pour qui ?</h4>
                    <p className="text-sm leading-relaxed text-foreground/60">{service.audience}</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Approche transversale */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <AuroraBackground grid intensity={0.8} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Vision systémique
            </span>
            <h2 className="mb-6 font-display text-3xl md:text-5xl">
              Notre approche <span className="text-aurora">transversale</span>
            </h2>
            <p className="mb-4 text-lg leading-relaxed text-foreground/70">
              Pourquoi choisir plusieurs services séparés quand vous pouvez avoir une transformation globale ?
            </p>
            <p className="leading-relaxed text-foreground/55">
              Nos cinq domaines d'expertise ne fonctionnent pas en silos. Chez Optix Global, nous adoptons une
              vision systémique de votre entreprise. La transformation digitale alimente l'automatisation.
              La stratégie guide l'optimisation opérationnelle. La performance financière mesure et valide l'ensemble.
              C'est cette cohérence entre tous les leviers qui produit des résultats exceptionnels et durables.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Outils & Technologies */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Outils & Technologies
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              Les meilleures technologies <span className="text-brand">pour vous</span>
            </h2>
          </Reveal>

          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool, i) => (
              <Reveal key={i} delay={i * 0.08} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <h3 className="mb-2 font-display text-base text-brand">{tool.category}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{tool.items}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA (page-specific) */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl md:text-5xl">
              Quel est votre défi <span className="text-aurora">prioritaire</span> aujourd'hui ?
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-foreground/60">
              Chaque transformation commence par une conversation. Partagez-nous votre situation et nous vous
              proposerons une première analyse gratuite pour identifier les leviers les plus impactants pour votre entreprise.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <MagneticButton>
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                >
                  Demander un diagnostic gratuit
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <Link
                  to="/methode"
                  className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground"
                >
                  Découvrir notre méthode
                </Link>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Shared CTA band */}
      <CTASection />

      <Footer />
    </div>
  );
};

export default ServicesPage;
