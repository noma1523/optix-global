import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, Search, PenTool, Rocket, RefreshCw,
  Eye, Layers, Shield, Building2, Zap, Users, TrendingUp, Clock,
  MapPin, Brain, Gauge, Heart, BarChart3, Target, Package
} from "lucide-react";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import Counter from "@/components/effects/Counter";
import MagneticButton from "@/components/effects/MagneticButton";
import AuroraBackground from "@/components/effects/AuroraBackground";
import VideoBackground from "@/components/effects/VideoBackground";

const pillars = [
  {
    icon: Eye,
    title: "La Clarté Avant l'Action",
    desc: "Nous ne prescrivons jamais avant de comprendre. Chaque intervention commence par une phase d'écoute et d'analyse approfondie. Votre entreprise est unique, votre contexte est spécifique, vos défis sont les vôtres — et nos solutions le seront aussi.",
  },
  {
    icon: Layers,
    title: "La Cohérence Systémique",
    desc: "Nous ne travaillons jamais sur un seul aspect de votre entreprise en ignorant les autres. La stratégie informe la technologie. La technologie soutient les opérations. Les opérations alimentent la performance financière. Tout est connecté.",
  },
  {
    icon: Shield,
    title: "La Durabilité des Résultats",
    desc: "Notre objectif n'est pas de produire un effet spectaculaire à court terme. Nous construisons des transformations qui tiennent dans le temps, qui s'intègrent dans la culture de l'organisation et qui continuent à produire de la valeur bien après notre passage.",
  },
];

const phases = [
  {
    num: "01",
    icon: Search,
    title: "Diagnostic",
    tagline: "Comprendre avant d'agir.",
    intro: "La première phase est la plus importante. Elle conditionne tout ce qui suit. Un mauvais diagnostic conduit inévitablement à de mauvaises solutions — même brillamment exécutées. Durant cette phase, nous immergeons totalement dans votre organisation pour en comprendre la réalité profonde.",
    sections: [
      { title: "L'organisation et sa structure", desc: "Comment votre entreprise est-elle organisée ? Qui prend les décisions ? Comment circule l'information ? Où se trouvent les goulots d'étranglement humains et organisationnels ?" },
      { title: "Les processus opérationnels", desc: "Nous cartographions l'ensemble de vos flux de travail — de la prospection à la livraison client. Nous identifions les étapes manuelles, les redondances, les pertes de temps et les points de friction." },
      { title: "Les systèmes et outils technologiques", desc: "Quels outils utilisez-vous actuellement ? Comment sont-ils interconnectés ? Quel est le niveau réel d'adoption par vos équipes ? Quel est votre niveau de maturité digitale global ?" },
      { title: "La performance financière", desc: "Quels sont vos indicateurs clés ? Où se trouvent vos marges ? Quels sont vos coûts cachés ? Quelles activités créent réellement de la valeur ?" },
      { title: "L'environnement stratégique", desc: "Quel est votre positionnement sur votre marché ? Qui sont vos concurrents ? Quelles opportunités êtes-vous en train de manquer ?" },
    ],
    deliverables: "Rapport de diagnostic complet qui synthétise notre analyse, identifie vos principaux enjeux et opportunités, et pose les bases de la phase suivante.",
    duration: "2 à 4 semaines selon la taille et la complexité de l'organisation.",
  },
  {
    num: "02",
    icon: PenTool,
    title: "Conception",
    tagline: "Dessiner la transformation avant de la construire.",
    intro: "C'est ici que la créativité stratégique et l'expertise technologique se rencontrent pour produire une vision de transformation sur mesure. Nous ne livrons pas des plans standardisés. Chaque stratégie est conçue spécifiquement pour votre organisation.",
    sections: [
      { title: "La stratégie de transformation", desc: "Quels sont les objectifs prioritaires ? Dans quel ordre attaquer les chantiers ? Comment équilibrer les gains rapides et les transformations de fond ? Quelle ambition se fixer à 6 mois, 12 mois, 3 ans ?" },
      { title: "L'architecture technologique", desc: "Quels outils, plateformes et systèmes faut-il mettre en place ? Comment les interconnecter pour créer un écosystème cohérent ? Comment intégrer l'intelligence artificielle là où elle crée le plus de valeur ?" },
      { title: "La cartographie des processus cibles", desc: "Nous dessinons vos processus tels qu'ils doivent fonctionner après la transformation — fluides, automatisés, mesurés et pilotés par des indicateurs clairs." },
      { title: "Le plan de gestion du changement", desc: "Nous anticipons les résistances potentielles, définissons les besoins en formation et construisons un plan d'accompagnement pour que vos équipes adhèrent à la transformation." },
      { title: "La feuille de route détaillée", desc: "Un plan d'action précis avec des jalons clairs, des responsabilités définies, des ressources allouées et des indicateurs de succès mesurables." },
    ],
    deliverables: "Stratégie de transformation documentée, architecture technologique cible, cartographie des processus futurs, plan de gestion du changement et feuille de route sur 12 à 18 mois.",
    duration: "2 à 6 semaines selon l'envergure de la transformation envisagée.",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Implémentation",
    tagline: "Construire la transformation dans la réalité.",
    intro: "C'est la phase d'exécution. Celle où les plans deviennent des réalités concrètes, où les outils sont installés et adoptés, où les processus redessinés commencent à fonctionner. Notre présence à vos côtés durant cette phase est essentielle.",
    sections: [
      { title: "Déploiement des outils et systèmes", desc: "Installation, configuration et personnalisation des solutions technologiques — outils d'automatisation comme n8n, plateformes de gestion comme Notion ou ClickUp, tableaux de bord sur mesure ou agents IA." },
      { title: "Automatisation des processus", desc: "Mise en place concrète des workflows automatisés. Chaque automatisation est testée, validée et documentée avant d'être mise en production." },
      { title: "Intégration des agents intelligents", desc: "Déploiement des agents IA — agents de traitement de données, assistants à la décision, systèmes de reporting automatique ou outils d'analyse prédictive." },
      { title: "Formation et transfert de compétences", desc: "Nous formons vos équipes à l'utilisation des nouveaux outils. Notre objectif est que chaque membre comprenne non seulement comment utiliser les outils, mais pourquoi." },
      { title: "Accompagnement au changement", desc: "Nous restons présents sur le terrain pour gérer les résistances, répondre aux questions et maintenir la dynamique de transformation." },
      { title: "Mise en place des indicateurs de performance", desc: "Déploiement de tous les KPIs et tableaux de bord pour mesurer en temps réel l'impact de la transformation en cours." },
    ],
    deliverables: "Systèmes opérationnels et documentés, équipes formées et autonomes, processus automatisés et fonctionnels, tableaux de bord actifs et premiers résultats mesurables.",
    duration: "4 à 16 semaines selon la complexité et l'envergure des chantiers.",
  },
  {
    num: "04",
    icon: RefreshCw,
    title: "Optimisation Continue",
    tagline: "La transformation n'a pas de ligne d'arrivée.",
    intro: "C'est la phase qui distingue fondamentalement la Méthode Optix. Nous ne livrons pas une mission et disparaissons. Le monde change, votre marché évolue, de nouvelles technologies émergent. L'optimisation continue vous permet de rester en avance.",
    sections: [
      { title: "Suivi des indicateurs de performance", desc: "Analyse régulière de vos KPIs pour mesurer l'impact réel de la transformation. Nous comparons les résultats aux objectifs et identifions les écarts à corriger." },
      { title: "Identification des opportunités d'amélioration", desc: "De nouvelles opportunités émergent — des processus supplémentaires à automatiser, des outils à améliorer, des fonctionnalités à ajouter. Nous les identifions et les priorisons avec vous." },
      { title: "Ajustements et itérations", desc: "Quand quelque chose ne fonctionne pas comme prévu, nous intervenons rapidement pour corriger, ajuster et optimiser." },
      { title: "Veille technologique appliquée", desc: "Nous suivons l'évolution des outils, plateformes et usages de l'IA pour vous proposer les innovations les plus pertinentes au moment le plus opportun." },
      { title: "Montée en compétence continue", desc: "Accompagnement de la progression de vos équipes et anticipation des besoins de formation liés aux évolutions technologiques." },
      { title: "Revues stratégiques périodiques", desc: "Revues régulières pour faire le point sur les résultats, recalibrer les priorités et décider des prochaines étapes." },
    ],
    deliverables: "Rapports de performance réguliers, plans d'amélioration itératifs, mises à jour des systèmes, sessions de formation complémentaires et revues stratégiques documentées.",
    duration: "Ongoing — de 6 mois à plusieurs années selon la profondeur du partenariat.",
  },
];

const uniquePoints = [
  { icon: MapPin, title: "Africaine dans son ADN", desc: "Conçue en tenant compte des réalités spécifiques du continent — contraintes d'infrastructure, dynamiques culturelles, ressources disponibles et opportunités propres aux marchés africains." },
  { icon: Layers, title: "Systémique et non fragmentée", desc: "Nous travaillons sur l'ensemble du système — stratégie, opérations, technologie et finance — de manière cohérente et coordonnée." },
  { icon: Gauge, title: "Mesurable à chaque étape", desc: "Chaque phase produit des livrables concrets et des indicateurs mesurables. La transformation n'est pas une boîte noire." },
  { icon: Brain, title: "L'IA comme accélérateur", desc: "L'intelligence artificielle est intégrée dès le diagnostic comme lentille d'analyse, et déployée dès l'implémentation comme accélérateur de performance." },
  { icon: Heart, title: "Respecte votre rythme", desc: "Nous adaptons le tempo à vos capacités d'absorption. La transformation doit énergiser votre organisation, pas l'épuiser." },
];

const stats = [
  { value: "−60%", label: "de tâches manuelles répétitives" },
  { value: "+340%", label: "d'amélioration de la productivité" },
  { value: "3,8×", label: "retour sur investissement moyen sur 12 mois" },
  { value: "−45%", label: "de délai dans les processus clés" },
  { value: "+80%", label: "de satisfaction des équipes" },
  { value: "4-8 sem.", label: "pour les premiers résultats" },
];

const orgTypes = [
  { icon: TrendingUp, title: "PME en croissance", desc: "Structurer leur développement, professionnaliser leurs opérations et se doter des outils nécessaires pour passer à l'étape supérieure." },
  { icon: Zap, title: "Startups ambitieuses", desc: "Scaler rapidement, automatiser dès le départ et construire une organisation capable de supporter une croissance rapide." },
  { icon: Building2, title: "Entreprises établies", desc: "Se réinventer sans perdre ce qui fait leur force lorsque leurs méthodes actuelles atteignent leurs limites." },
  { icon: Users, title: "Groupes et holdings", desc: "Harmoniser les pratiques à travers leurs filiales, améliorer leur pilotage global et intégrer les technologies à grande échelle." },
];

const MethodePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero — flagship, video background */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden pt-32 pb-20 noise">
        <VideoBackground src="/videos/orbit.mp4" poster="/videos/posters/orbit.png" focus="left" overlay={0.5} />

        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-3xl"
          >
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Notre méthode
            </span>
            <h1 className="mb-6 font-display text-4xl font-light leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
              La Méthode <span className="text-aurora font-medium">Optix</span>
            </h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mb-8 h-px w-28 origin-left bg-gradient-to-r from-accent to-transparent"
            />
            <p className="mb-4 font-display text-xl text-foreground/80">
              Une approche unique, structurée et éprouvée pour transformer durablement votre entreprise.
            </p>
            <p className="max-w-2xl text-lg font-light leading-relaxed text-foreground/55">
              Transformer une entreprise, ce n'est pas installer un logiciel ou rédiger un rapport de 100 pages.
              C'est changer profondément la manière dont une organisation pense, fonctionne et crée de la valeur.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Qu'est-ce que la Méthode Optix */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-4xl">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Le cadre
            </span>
            <h2 className="mb-8 font-display text-3xl md:text-5xl">
              Qu'est-ce que la Méthode <span className="text-brand">Optix</span> ?
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-foreground/60">
              <p>
                La Méthode Optix est le cadre d'intervention propriétaire développé par Optix Global pour accompagner
                les entreprises africaines dans leur transformation stratégique et technologique.
              </p>
              <p>
                Elle repose sur une conviction fondamentale : <strong className="font-semibold text-foreground">la transformation durable naît de l'alignement
                entre la vision, les opérations et la technologie.</strong>
              </p>
              <p>
                Trop souvent, les entreprises investissent dans la technologie sans avoir clarifié leur stratégie.
                Ou elles définissent une belle stratégie sans avoir les outils opérationnels pour l'exécuter.
                La Méthode Optix aligne ces trois dimensions de manière cohérente, progressive et mesurable.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Les 3 Piliers */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Fondations
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              Les trois piliers <span className="text-brand">fondamentaux</span>
            </h2>
          </Reveal>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <p.icon size={18} />
                    </div>
                    <h3 className="mb-4 font-display text-lg">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{p.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Les 4 Phases */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-16 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Le processus
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              Les 4 phases de la <span className="text-aurora">Méthode Optix</span>
            </h2>
          </Reveal>

          <div className="mx-auto max-w-4xl space-y-16">
            {phases.map((phase, i) => (
              <Reveal key={i} y={36}>
                <div className="relative">
                  {/* Phase Header */}
                  <div className="mb-8 flex items-start gap-6">
                    <span className="shrink-0 font-display text-7xl font-bold leading-none text-brand md:text-8xl">
                      {phase.num}
                    </span>
                    <div>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                        <phase.icon size={22} />
                      </div>
                      <h3 className="mb-2 font-display text-3xl md:text-4xl">{phase.title}</h3>
                      <p className="font-display text-lg text-accent">{phase.tagline}</p>
                    </div>
                  </div>

                  <p className="mb-8 text-lg leading-relaxed text-foreground/60">{phase.intro}</p>

                  {/* Sections */}
                  <h4 className="mb-5 font-display text-lg">
                    Ce que nous {i === 0 ? "analysons" : i === 1 ? "concevons" : i === 2 ? "mettons en place" : "faisons"} :
                  </h4>
                  <div className="mb-8 space-y-4">
                    {phase.sections.map((s, j) => (
                      <div
                        key={j}
                        className="glass flex gap-4 rounded-2xl border border-white/10 p-5 transition-all hover:border-accent/30"
                      >
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                        <div>
                          <h5 className="mb-1 font-semibold text-foreground">{s.title}</h5>
                          <p className="text-sm leading-relaxed text-foreground/55">{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Deliverables & Duration */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="glass rounded-2xl border-l-2 border-accent p-6">
                      <h5 className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                        <Package size={14} /> Livrables
                      </h5>
                      <p className="text-sm leading-relaxed text-foreground/55">{phase.deliverables}</p>
                    </div>
                    <div className="glass rounded-2xl border-l-2 border-[hsl(var(--aurora-cyan))] p-6">
                      <h5 className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(var(--aurora-cyan))]">
                        <Clock size={14} /> Durée typique
                      </h5>
                      <p className="text-sm leading-relaxed text-foreground/55">{phase.duration}</p>
                    </div>
                  </div>

                  {i < phases.length - 1 && (
                    <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ce qui rend la méthode unique */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Notre différence
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              Ce qui rend la Méthode Optix <span className="text-brand">unique</span>
            </h2>
          </Reveal>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {uniquePoints.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <p.icon size={18} />
                    </div>
                    <h3 className="mb-3 font-display text-lg">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{p.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <AuroraBackground intensity={0.7} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Résultats
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              La Méthode Optix en <span className="text-aurora">chiffres</span>
            </h2>
          </Reveal>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 text-center">
                    <Counter value={s.value} className="mb-2 block font-display text-3xl font-bold text-brand md:text-4xl" />
                    <p className="text-sm text-foreground/55">{s.label}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Types d'organisations */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Pour qui
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              Pour quels types d'<span className="text-brand">organisations</span> ?
            </h2>
          </Reveal>
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {orgTypes.map((o, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border flex h-full gap-5 rounded-2xl p-6 md:p-8">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <o.icon size={20} />
                    </div>
                    <div>
                      <h3 className="mb-2 font-display text-lg">{o.title}</h3>
                      <p className="text-sm leading-relaxed text-foreground/55">{o.desc}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <AuroraBackground intensity={0.8} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal y={36} className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl md:text-5xl">
              Votre transformation commence <span className="text-aurora">ici</span>
            </h2>
            <p className="mb-4 text-lg leading-relaxed text-foreground/60">
              La première étape est simple : une conversation de 45 minutes pour comprendre votre situation,
              identifier vos enjeux prioritaires et vous expliquer comment la Méthode Optix peut s'appliquer à votre cas spécifique.
            </p>
            <p className="mb-10 text-foreground/55">
              Cette conversation est <strong className="font-semibold text-foreground">gratuite</strong> et <strong className="font-semibold text-foreground">sans engagement</strong>.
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
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-semibold text-foreground transition-all hover:border-accent/40"
              >
                Découvrir nos services
              </Link>
              <Link
                to="/outils"
                className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-semibold text-accent transition-all hover:border-accent/40"
              >
                Outils gratuits
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MethodePage;
