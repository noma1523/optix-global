import { Landmark, ShoppingCart, Wheat, Factory, HeartPulse, Users, ArrowRight, Eye, Settings, BarChart3, Wrench, MessageSquare, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TechParticles from "@/components/TechParticles";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import MagneticButton from "@/components/effects/MagneticButton";
import AuroraBackground from "@/components/effects/AuroraBackground";
import VideoBackground from "@/components/effects/VideoBackground";

const sectors = [
  {
    num: "01",
    icon: Landmark,
    title: "Services Financiers",
    subtitle: "Digitaliser la finance. Accélérer l'inclusion.",
    intro: "Le secteur financier africain est en pleine révolution. La fintech bouleverse les modèles traditionnels, l'inclusion financière progresse à grande vitesse et les régulateurs imposent des exigences de conformité de plus en plus complexes.",
    challenges: [
      "Processus de traitement des opérations largement manuels — délais, erreurs, coûts élevés",
      "Conformité réglementaire mobilisant des ressources considérables",
      "Relation client fragmentée entre systèmes non interconnectés",
      "Analyse des risques reposant sur des méthodes traditionnelles peu précises",
      "Concurrence des fintechs imposant une agilité difficile à développer",
    ],
    solutions: [
      "Automatisation des processus critiques — transactions, KYC, reporting réglementaire",
      "Tableaux de bord financiers en temps réel pour une visibilité totale",
      "Outils d'analyse de données pour la gestion des risques",
      "Transformation digitale de l'expérience client",
    ],
    results: "Réduction significative du temps de traitement, amélioration de la conformité, réduction des erreurs humaines et amélioration de la satisfaction client.",
    profiles: "Banques commerciales, institutions de microfinance, compagnies d'assurance, sociétés de transfert d'argent, fintechs en croissance, coopératives financières.",
  },
  {
    num: "02",
    icon: ShoppingCart,
    title: "Commerce & Distribution",
    subtitle: "Optimiser chaque maillon de la chaîne.",
    intro: "Le commerce africain est en transformation rapide. L'essor du e-commerce, l'évolution des comportements d'achat et la pression sur les marges obligent les acteurs du secteur à repenser leur modèle opérationnel.",
    challenges: [
      "Gestion des stocks approximative — ruptures coûteuses ou surstocks immobilisant la trésorerie",
      "Visibilité insuffisante sur la supply chain",
      "Processus de commande, facturation et livraison très manuels",
      "Relation client manquant de personnalisation et de suivi structuré",
      "Absence d'outils d'analyse de la performance commerciale",
    ],
    solutions: [
      "Digitalisation de toute la chaîne commerciale — commande fournisseur à livraison client",
      "Systèmes de gestion des stocks intelligents et prédictifs",
      "Automatisation administrative — facturation, relances, reporting",
      "Outils CRM et d'analyse pour piloter la croissance avec précision",
    ],
    results: "Réduction des ruptures de stock, amélioration des délais de livraison, optimisation de la trésorerie et augmentation du chiffre d'affaires par client.",
    profiles: "Grossistes et distributeurs, enseignes de grande distribution, acteurs du e-commerce, importateurs-exportateurs, réseaux de franchises, plateformes B2B.",
  },
  {
    num: "03",
    icon: Wheat,
    title: "Agriculture & Agribusiness",
    subtitle: "Moderniser l'agriculture africaine. Nourrir l'ambition du continent.",
    intro: "L'agriculture reste le pilier de nombreuses économies africaines et représente l'un des secteurs à plus fort potentiel de transformation. L'intégration intelligente de la technologie peut démultiplier la productivité et réduire les pertes.",
    challenges: [
      "Traçabilité des produits agricoles souvent inexistante — accès limité aux marchés premium",
      "Gestion manuelle et peu efficace des coopératives et groupements",
      "Accès au financement difficile faute de données fiables",
      "Supply chain agricole fragmentée — pertes post-récolte importantes",
      "Prise de décision agronomique et commerciale sans données suffisantes",
    ],
    solutions: [
      "Systèmes de traçabilité digitale de la production à la distribution",
      "Digitalisation de la gestion des coopératives — collecte, paiements, livraisons",
      "Tableaux de bord de pilotage en temps réel pour l'agro-industrie",
      "Automatisation des processus administratifs et commerciaux",
    ],
    results: "Réduction des pertes post-récolte, amélioration de l'accès aux marchés, meilleure gestion des coopératives et augmentation des revenus des producteurs.",
    profiles: "Entreprises agro-industrielles, coopératives agricoles, exportateurs, transformation agroalimentaire, plateformes d'agrégation, fonds d'investissement agricoles.",
  },
  {
    num: "04",
    icon: Factory,
    title: "Industrie & Manufacture",
    subtitle: "Moderniser la production. Maximiser la performance.",
    intro: "L'industrie africaine est à un tournant. Entre la pression concurrentielle internationale, les exigences de qualité et la nécessité de réduire les coûts, les industriels qui embrassent la modernisation construiront des avantages compétitifs durables.",
    challenges: [
      "Maintenance réactive plutôt que préventive — arrêts de production coûteux",
      "Suivi insuffisant de la production en temps réel",
      "Gestion des approvisionnements sans visibilité ni anticipation",
      "Données de production rarement exploitées pour optimiser les processus",
      "Gestion administrative chronophage — planification, facturation, reporting",
    ],
    solutions: [
      "Systèmes de suivi de production en temps réel",
      "Outils de planification de maintenance préventive",
      "Automatisation de la gestion des approvisionnements",
      "Tableaux de bord de performance industrielle et analyse de données",
    ],
    results: "Réduction des arrêts de production, amélioration du taux de rendement global, optimisation des coûts et amélioration de la qualité.",
    profiles: "Unités de production industrielle, entreprises de manufacture et assemblage, industries de transformation, entreprises de BTP, groupes industriels diversifiés.",
  },
  {
    num: "05",
    icon: HeartPulse,
    title: "Santé",
    subtitle: "Digitaliser les soins. Améliorer les vies.",
    intro: "Le secteur de la santé africain fait face à des défis considérables — ressources limitées, demande croissante, exigences réglementaires. La technologie offre des solutions concrètes pour faire plus avec les mêmes ressources.",
    challenges: [
      "Gestion administrative très manuelle — dossiers patients, rendez-vous, facturation, stocks",
      "Suivi des patients manquant de coordination entre services",
      "Gestion financière opaque rendant difficile l'optimisation des ressources",
      "Reporting aux autorités sanitaires chronophage et sujet aux erreurs",
      "Absence d'outils d'analyse pour l'allocation des ressources",
    ],
    solutions: [
      "Dossiers patients électroniques, gestion rendez-vous, facturation automatisée",
      "Systèmes de coordination des soins entre équipes médicales",
      "Tableaux de bord de gestion — occupation, performance, qualité des soins",
      "Automatisation des processus de reporting réglementaire",
    ],
    results: "Réduction des délais d'attente, amélioration de la gestion des stocks, meilleure coordination des soins et optimisation des coûts opérationnels.",
    profiles: "Cliniques et hôpitaux privés, groupes de santé, pharmacies, laboratoires d'analyses, cabinets médicaux, plateformes de télémédecine.",
  },
  {
    num: "06",
    icon: Users,
    title: "PME & Startups",
    subtitle: "Construire vite. Construire bien. Construire pour durer.",
    intro: "Les PME et startups africaines sont le moteur de la croissance du continent. Agiles, innovantes et portées par des entrepreneurs ambitieux. Mais sans les bonnes structures, cette énergie peut se dissiper rapidement.",
    challenges: [
      "Croissance plus rapide que les processus — coordination, qualité, scalabilité",
      "Absence de structures claires et de systèmes de pilotage",
      "Fondateurs submergés par les tâches opérationnelles",
      "Rigueur et transparence financière insuffisantes pour les investisseurs",
      "Sous-exploitation de la technologie et de l'automatisation dès les premières étapes",
    ],
    solutions: [
      "Structuration de l'organisation pour croître sans se déformer",
      "Automatisation des tâches répétitives dès les premières étapes",
      "Outils financiers simples et efficaces pour la visibilité financière",
      "Préparation aux levées de fonds — business plans, modèles financiers, dashboards",
    ],
    results: "Meilleure scalabilité, réduction du temps opérationnel des fondateurs, amélioration de la visibilité financière et accélération de la croissance.",
    profiles: "Startups tech et non-tech en croissance, PME en structuration, entrepreneurs en levée de fonds, jeunes entreprises familiales en professionnalisation.",
  },
];

const commonApproach = [
  { icon: Eye, title: "Une immersion réelle dans votre réalité", desc: "Nous prenons le temps de comprendre votre secteur, vos contraintes spécifiques et les dynamiques propres à votre marché avant de proposer quoi que ce soit." },
  { icon: Settings, title: "Des solutions adaptées, jamais standardisées", desc: "Chaque organisation reçoit une approche construite pour elle, en tenant compte de ses spécificités sectorielles." },
  { icon: BarChart3, title: "Des KPIs propres à votre secteur", desc: "Les indicateurs d'une institution financière ne sont pas ceux d'une entreprise agricole. Nous définissons ceux qui comptent vraiment dans votre industrie." },
  { icon: Wrench, title: "Une connaissance des outils sectoriels", desc: "Nous maîtrisons les technologies spécifiques à chaque secteur et les intégrons dans notre architecture quand c'est pertinent." },
];

const SecteursPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden py-32 lg:py-40 noise">
        <VideoBackground src="/videos/circuit-grid.mp4" poster="/videos/posters/circuit-grid.png" focus="left" overlay={0.5} />
        <TechParticles count={12} color="blue" />
        <div className="pointer-events-none absolute top-1/3 right-[12%] h-52 w-52 rotate-45 rounded-3xl border border-accent/10" />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="max-w-3xl">
            <span className="mb-6 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Nos secteurs d'intervention
            </span>
            <h1 className="mb-6 font-display text-4xl font-light leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Nos Secteurs <span className="text-aurora font-medium">d'Intervention</span>
            </h1>
            <p className="mb-6 font-display text-lg text-foreground/80 md:text-xl">
              Une expertise transversale. Une adaptation sectorielle précise.
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-foreground/55 md:text-base">
              Chaque secteur a ses propres règles, ses propres défis et ses propres opportunités. Nous adaptons notre approche, nos outils et notre expertise aux réalités spécifiques de votre secteur — parce que transformer une entreprise agricole n'est pas la même chose que transformer une institution financière.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why sectoral approach */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Pourquoi une approche sectorielle ?
            </span>
            <h2 className="mb-6 font-display text-3xl md:text-5xl">
              Comprendre votre <span className="text-brand">réalité</span> avant d'agir
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-foreground/55 md:text-base">
              Trop de cabinets de conseil appliquent les mêmes recettes génériques à tous leurs clients. Le résultat : des recommandations déconnectées, des outils inadaptés et des transformations qui ne tiennent pas.
            </p>
            <p className="text-sm leading-relaxed text-foreground/55 md:text-base">
              Chez Optix Global, nous investissons dans la compréhension profonde de chaque secteur — dynamiques de marché, contraintes réglementaires, processus spécifiques, indicateurs propres et opportunités de transformation uniques. C'est cette connaissance qui nous permet de proposer des solutions véritablement adaptées.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Sectors */}
      {sectors.map((sector, idx) => (
        <section
          key={sector.num}
          className={`relative overflow-hidden py-24 lg:py-32 ${idx % 2 === 0 ? "bg-card/40" : ""}`}
        >
          <div className="container relative z-10 mx-auto px-6">
            {/* Header */}
            <Reveal className="mb-10 flex items-start gap-6">
              <span className="font-display text-5xl font-light leading-none text-accent/15 md:text-6xl">
                {sector.num}
              </span>
              <div>
                <div className="mb-3 flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                    <sector.icon size={18} />
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl">{sector.title}</h2>
                </div>
                <p className="font-display text-lg text-brand">{sector.subtitle}</p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mb-12 max-w-3xl text-sm leading-relaxed text-foreground/55 md:text-base">
                {sector.intro}
              </p>
            </Reveal>

            <div className="mb-8 grid gap-6 lg:grid-cols-2">
              {/* Challenges */}
              <Reveal delay={0.1} x={-20} className="h-full">
                <TiltCard className="group h-full" max={6}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                        <AlertTriangle size={18} />
                      </div>
                      <h3 className="font-display text-lg text-foreground">Les défis spécifiques</h3>
                    </div>
                    <ul className="space-y-3">
                      {sector.challenges.map((c, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/55">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/25" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>

              {/* Solutions */}
              <Reveal delay={0.18} x={20} className="h-full">
                <TiltCard className="group h-full" max={6}>
                  <div className="glass-strong glow-border relative h-full overflow-hidden rounded-2xl p-6 ring-1 ring-accent/20 md:p-8">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/20 text-accent ring-1 ring-accent/30">
                        <CheckCircle2 size={18} />
                      </div>
                      <h3 className="font-display text-lg">Comment Optix Global intervient</h3>
                    </div>
                    <ul className="space-y-3">
                      {sector.solutions.map((s, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/70">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            </div>

            {/* Results & Profiles */}
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal delay={0.1} className="h-full">
                <TiltCard className="group h-full" max={6}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                      Résultats typiques
                    </span>
                    <p className="text-sm leading-relaxed text-foreground/55">{sector.results}</p>
                  </div>
                </TiltCard>
              </Reveal>
              <Reveal delay={0.18} className="h-full">
                <TiltCard className="group h-full" max={6}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                      Profils accompagnés
                    </span>
                    <p className="text-sm leading-relaxed text-foreground/55">{sector.profiles}</p>
                  </div>
                </TiltCard>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      {/* Common approach */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Approche commune
            </span>
            <h2 className="mb-4 font-display text-3xl md:text-5xl">
              Les fondamentaux de <span className="text-brand">chaque intervention</span>
            </h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {commonApproach.map((item, i) => (
              <Reveal key={i} delay={i * 0.1} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border relative flex h-full flex-col rounded-2xl p-6 md:p-8">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20 transition-colors group-hover:bg-accent/20">
                      <item.icon size={18} />
                    </div>
                    <h3 className="mb-3 font-display text-lg">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{item.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Not listed */}
      <section className="relative overflow-hidden bg-card/40 py-20">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
              <MessageSquare size={22} />
            </div>
            <h3 className="mb-4 font-display text-2xl">Votre secteur n'est pas listé ?</h3>
            <p className="mb-6 text-sm leading-relaxed text-foreground/55 md:text-base">
              Notre approche est fondamentalement transversale. Nous avons la capacité d'adapter la Méthode Optix à tout contexte sectoriel. Contactez-nous et décrivez votre activité.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent transition-colors hover:text-accent/80"
            >
              Nous contacter
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24 lg:py-32 noise">
        <AuroraBackground grid intensity={1} />
        <TechParticles count={10} color="blue" />
        <div className="pointer-events-none absolute bottom-1/4 right-[8%] h-40 w-40 rotate-12 rounded-3xl border border-accent/10" />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 font-display text-3xl md:text-5xl lg:text-6xl">
              Vous vous reconnaissez dans l'un de ces <span className="text-aurora">secteurs</span> ?
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-sm leading-relaxed text-foreground/55 md:text-base">
              Chaque transformation commence par une conversation. Partagez-nous votre contexte sectoriel et vos défis — nous vous proposerons une première analyse gratuite et personnalisée.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row sm:items-center">
              <MagneticButton>
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                >
                  Demander un diagnostic sectoriel gratuit
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <Link
                  to="/methode"
                  className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground"
                >
                  Découvrir la Méthode Optix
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

export default SecteursPage;
