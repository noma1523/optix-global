import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  CheckCircle2, ArrowRight, Sparkles, Award, TrendingUp, Shield, Leaf,
  Flame, Compass, Lightbulb, Handshake, Eye, Target, Layers, Users
} from "lucide-react";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import MagneticButton from "@/components/effects/MagneticButton";
import AuroraBackground from "@/components/effects/AuroraBackground";
import VideoBackground from "@/components/effects/VideoBackground";

const missionItems = [
  "Structurer leur croissance de manière durable et maîtrisée",
  "Optimiser leurs opérations pour plus d'efficacité et moins de gaspillage",
  "Automatiser leurs processus pour libérer le potentiel humain",
  "Améliorer leur rentabilité grâce à une meilleure allocation des ressources",
  "Intégrer l'intelligence artificielle comme avantage compétitif réel",
];

const values = [
  {
    icon: Sparkles,
    title: "Innovation",
    desc: "Nous refusons le statu quo. Nous cherchons constamment de meilleures approches, de meilleurs outils et de meilleures façons d'accompagner nos clients. L'innovation n'est pas un département chez nous — c'est un état d'esprit permanent.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "Nous ne faisons pas les choses à moitié. Chaque diagnostic, chaque stratégie, chaque solution que nous livrons est le fruit d'un travail rigoureux, documenté et orienté résultats. La médiocrité n'a pas sa place dans notre façon de travailler.",
  },
  {
    icon: TrendingUp,
    title: "Performance",
    desc: "Nous sommes obsédés par les résultats mesurables. Nos recommandations sont toujours ancrées dans la réalité opérationnelle de nos clients et évaluées à l'aune d'indicateurs concrets. Si ça ne performe pas, nous ajustons.",
  },
  {
    icon: Shield,
    title: "Intégrité",
    desc: "Nous disons ce que nous pensons et nous pensons ce que nous disons. Nous ne vendons pas des solutions dont nos clients n'ont pas besoin. Nous ne promettons pas ce que nous ne pouvons pas tenir. La confiance est le fondement de chaque relation que nous construisons.",
  },
  {
    icon: Leaf,
    title: "Impact Durable",
    desc: "Nous pensons long terme. Les transformations que nous accompagnons ne doivent pas s'essouffler après six mois. Nous construisons des fondations solides, des équipes autonomes et des systèmes pérennes qui continuent à créer de la valeur bien après notre passage.",
  },
];

const differentiators = [
  {
    num: "01",
    title: "Une approche globale et cohérente",
    desc: "Beaucoup de prestataires interviennent sur un seul aspect de votre entreprise. Optix Global adopte une vision systémique. Nous comprenons comment la stratégie, les opérations, la technologie et les finances s'influencent mutuellement — et nous travaillons sur ces leviers de manière coordonnée pour un impact maximal.",
  },
  {
    num: "02",
    title: "L'IA au cœur de tout",
    desc: "L'intelligence artificielle n'est pas un service additionnel chez nous. C'est un fil conducteur qui traverse l'ensemble de notre approche. Qu'il s'agisse d'automatisation, d'analyse stratégique ou de pilotage financier, nous intégrons systématiquement les meilleures solutions IA disponibles pour amplifier les résultats.",
  },
  {
    num: "03",
    title: "Des outils propriétaires",
    desc: "Nous ne nous contentons pas d'utiliser les outils des autres. Optix Global développe ses propres solutions digitales : générateurs automatisés de business plans, outils d'audit d'automatisation en ligne, tableaux de bord financiers intelligents et systèmes d'analyse de performance.",
  },
  {
    num: "04",
    title: "Un ancrage africain authentique",
    desc: "Nous connaissons les contraintes réelles du terrain africain — les infrastructures parfois limitées, les contextes réglementaires spécifiques, les dynamiques de marché propres à chaque pays, les réalités culturelles qui influencent les organisations. Nos solutions sont conçues pour fonctionner dans ce contexte, pas malgré lui.",
  },
  {
    num: "05",
    title: "Un partenariat, pas une prestation",
    desc: "Nous ne livrons pas des rapports. Nous construisons des transformations. Cela signifie que nous restons impliqués dans la durée, que nous mesurons les résultats avec vous et que nous ajustons le cap quand c'est nécessaire. Votre succès est notre succès.",
  },
];

const positions = [
  { icon: Flame, title: "Catalyseur de performance", desc: "Nous déclenchons des changements profonds qui libèrent le potentiel caché de votre organisation." },
  { icon: Compass, title: "Architecte stratégique", desc: "Nous concevons des structures solides sur lesquelles votre croissance peut s'appuyer durablement." },
  { icon: Lightbulb, title: "Accélérateur d'innovation", desc: "Nous introduisons les technologies et méthodes qui vous donnent une longueur d'avance sur votre marché." },
  { icon: Handshake, title: "Partenaire de transformation durable", desc: "Nous restons à vos côtés pour que les changements tiennent, évoluent et continuent à produire des résultats." },
];

const identityCards = [
  { icon: Target, title: "Un cabinet stratégique", desc: "Capable d'analyser votre situation, de définir une direction claire et de structurer votre croissance avec rigueur et vision." },
  { icon: Layers, title: "Un intégrateur technologique", desc: "Capable de traduire cette stratégie en systèmes concrets, en outils performants et en automatisations intelligentes." },
  { icon: Users, title: "Un partenaire de long terme", desc: "Pas un prestataire qui livre une mission et disparaît, mais un allié qui reste à vos côtés, suit vos résultats et s'assure que la transformation tient dans le temps." },
];

const APropos = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden pt-32 pb-20 noise">
        <VideoBackground src="/videos/data-network.mp4" poster="/videos/posters/data-network.png" focus="left" overlay={0.5} />

        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="max-w-3xl">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Qui sommes-nous
            </span>
            <h1 className="mb-6 font-display text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Un cabinet né d'une conviction : l'Afrique mérite des entreprises de{" "}
              <span className="text-aurora font-medium">classe mondiale.</span>
            </h1>
            <div className="h-px w-28 origin-left bg-gradient-to-r from-accent to-transparent" />
          </Reveal>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-4xl">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Notre histoire
            </span>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/60">
              <p>
                Optix Global est né d'un constat simple mais puissant : les entreprises africaines regorgent de potentiel,
                d'ambition et d'énergie — mais elles manquent souvent des outils, des méthodes et de l'accompagnement
                nécessaires pour exprimer pleinement ce potentiel.
              </p>
              <p>
                Face à un continent en pleine accélération économique, face à une jeunesse entrepreneuriale parmi les plus
                dynamiques au monde, et face à des technologies qui redéfinissent les règles du jeu à une vitesse sans
                précédent, une question s'est imposée :
              </p>
              <blockquote className="border-l-2 border-accent pl-6 py-2 font-display text-2xl font-medium italic text-foreground">
                Qui va accompagner les entreprises africaines dans cette transformation ?
              </blockquote>
              <p>
                Optix Global a été créé pour répondre à cette question. Nous sommes un cabinet africain, pensé par et pour
                l'Afrique, avec une ambition continentale claire : devenir la référence de la transformation stratégique
                et technologique sur le continent.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Notre Identité */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-4xl">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Notre identité
            </span>
            <h2 className="mb-6 font-display text-3xl md:text-5xl">
              Quelque chose de <span className="text-brand">nouveau</span>
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-foreground/60">
              Optix Global n'est pas une agence digitale classique. Nous ne sommes pas non plus un cabinet de conseil traditionnel.
              Nous sommes un acteur hybride qui combine ce que ces deux mondes ont de meilleur, et y ajoute la puissance de
              l'intelligence artificielle. Nous sommes à la fois :
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {identityCards.map((card, i) => (
                <Reveal key={i} delay={i * 0.1} className="h-full">
                  <TiltCard className="group h-full" max={8}>
                    <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                        <card.icon size={18} />
                      </div>
                      <h3 className="mb-3 font-display text-lg">{card.title}</h3>
                      <p className="text-sm leading-relaxed text-foreground/55">{card.desc}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Vision */}
            <Reveal x={-30}>
              <div className="glass glow-border h-full rounded-2xl p-8 md:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                  <Eye size={28} />
                </div>
                <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                  Notre vision
                </span>
                <p className="mb-4 font-display text-lg font-medium text-foreground">
                  Construire un écosystème entrepreneurial africain performant, innovant et technologiquement avancé.
                </p>
                <div className="space-y-4 leading-relaxed text-foreground/60">
                  <p>
                    Nous croyons profondément que l'Afrique n'a pas à imiter les modèles venus d'ailleurs. Elle a la capacité
                    de créer les siens — des modèles qui tiennent compte de ses réalités, qui s'appuient sur ses forces et qui
                    répondent à ses besoins spécifiques.
                  </p>
                  <p>
                    Notre vision, c'est une Afrique où les entreprises locales rivalisent d'excellence avec les meilleures
                    organisations mondiales. Optix Global ambitionne de devenir un acteur majeur de cette modernisation —
                    non pas en imposant des solutions importées, mais en construisant des transformations ancrées dans les réalités africaines.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Mission */}
            <Reveal x={30}>
              <div className="glass glow-border h-full rounded-2xl p-8 md:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                  <Target size={28} />
                </div>
                <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                  Notre mission
                </span>
                <p className="mb-6 text-foreground/60">Aider les entreprises africaines à :</p>
                <div className="mb-6 space-y-3">
                  {missionItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                      <span className="text-sm text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-foreground/60">
                  Notre mission n'est pas de rendre les entreprises dépendantes de nous. Elle est de les rendre plus fortes,
                  plus autonomes et mieux armées pour faire face aux défis d'aujourd'hui et de demain.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Nos valeurs
            </span>
            <h2 className="mb-4 font-display text-3xl md:text-5xl">
              Des engagements <span className="text-brand">concrets</span>
            </h2>
            <p className="text-sm leading-relaxed text-foreground/55">
              Chez Optix Global, nos valeurs ne sont pas des mots sur un mur. Ce sont des engagements concrets qui guident
              chacune de nos décisions, chacune de nos recommandations et chacune de nos relations avec nos clients.
            </p>
          </Reveal>

          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={i} delay={i * 0.08} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <v.icon size={18} />
                    </div>
                    <h3 className="mb-3 font-display text-lg">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{v.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ce qui nous différencie */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Notre différence
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              Ce qui nous <span className="text-brand">différencie</span>
            </h2>
          </Reveal>

          <div className="mx-auto max-w-4xl space-y-5">
            {differentiators.map((d, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <TiltCard className="group" max={4}>
                  <div className="glass glow-border flex gap-6 rounded-2xl p-6 md:p-8">
                    <span className="shrink-0 font-display text-5xl font-light leading-none text-accent/25">{d.num}</span>
                    <div>
                      <h3 className="mb-3 font-display text-xl">{d.title}</h3>
                      <p className="leading-relaxed text-foreground/60">{d.desc}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Positionnement */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <AuroraBackground intensity={0.6} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Notre positionnement
            </span>
            <h2 className="font-display text-3xl md:text-5xl">
              À l'intersection de quatre <span className="text-aurora">rôles</span> complémentaires
            </h2>
          </Reveal>

          <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {positions.map((p, i) => (
              <Reveal key={i} delay={i * 0.1} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 text-center md:p-8">
                    <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <p.icon size={18} />
                    </div>
                    <h3 className="mb-2 font-display text-base">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{p.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ambition */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-4xl">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Notre ambition
            </span>
            <h2 className="mb-8 font-display text-3xl md:text-5xl">
              Devenir la référence africaine de la transformation <span className="text-aurora">stratégique et technologique.</span>
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/60">
              <p>
                Pas seulement un cabinet reconnu dans un pays ou une région. Une référence continentale — celle vers laquelle
                se tournent les dirigeants africains ambitieux lorsqu'ils veulent transformer leur organisation, accélérer
                leur croissance ou intégrer les technologies de demain.
              </p>
              <p>
                Pour y parvenir, nous travaillons sur plusieurs fronts simultanément : l'excellence de notre accompagnement
                client, le développement de nos outils propriétaires, le renforcement de nos expertises sectorielles et la
                construction d'un réseau de partenaires stratégiques à travers le continent.
              </p>
              <blockquote className="border-l-2 border-accent pl-6 py-2 font-display text-xl font-medium italic text-foreground">
                L'Afrique est en train d'écrire l'un des chapitres les plus fascinants de l'histoire économique mondiale.
                Optix Global est là pour aider ses entreprises à en être les auteurs, pas les spectateurs.
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-card/40 py-24 lg:py-32">
        <AuroraBackground grid intensity={0.8} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl md:text-5xl">
              Vous partagez cette <span className="text-aurora">vision</span> ?
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-foreground/60">
              Que vous soyez dirigeant d'une PME, fondateur d'une startup ou responsable d'une grande organisation,
              si vous croyez que votre entreprise peut faire mieux — nous voulons vous rencontrer.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <MagneticButton>
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft"
                >
                  Discutons de votre projet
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

export default APropos;
