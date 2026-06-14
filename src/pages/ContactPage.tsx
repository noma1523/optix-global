import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/effects/Reveal";
import TiltCard from "@/components/effects/TiltCard";
import MagneticButton from "@/components/effects/MagneticButton";
import AuroraBackground from "@/components/effects/AuroraBackground";
import VideoBackground from "@/components/effects/VideoBackground";
import { Link } from "react-router-dom";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  ArrowRight, CheckCircle2, Clock, MessageSquare, Phone, Calendar,
  Linkedin, Twitter, Youtube, Instagram, Users, Briefcase, Building2,
  Handshake, Cpu, ChevronDown, ChevronUp, Mail, Globe
} from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Le nom est requis").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z.string().trim().min(6, "Numéro de téléphone requis").max(30),
  company: z.string().trim().min(1, "Nom d'entreprise requis").max(200),
  sector: z.string().min(1, "Veuillez sélectionner un secteur"),
  size: z.string().min(1, "Veuillez sélectionner la taille"),
  need: z.string().min(1, "Veuillez sélectionner votre besoin"),
  message: z.string().trim().min(10, "Décrivez votre situation (min. 10 caractères)").max(2000),
  source: z.string().min(1, "Veuillez indiquer comment vous nous avez connu"),
});

type ContactForm = z.infer<typeof contactSchema>;

const sectors = [
  "Services Financiers",
  "Commerce & Distribution",
  "Agriculture",
  "Industrie",
  "Santé",
  "PME & Startups",
  "Autre",
];

const sizes = [
  "1 à 10 personnes",
  "11 à 50 personnes",
  "51 à 200 personnes",
  "Plus de 200 personnes",
];

const needs = [
  "Transformation Digitale",
  "Automatisation & IA",
  "Stratégie d'Entreprise",
  "Optimisation Opérationnelle",
  "Performance Financière",
  "Je ne sais pas encore",
];

const sources = [
  "Bouche-à-oreille",
  "Réseaux sociaux",
  "Moteur de recherche",
  "Événement",
  "Autre",
];

const timeline = [
  { time: "Dans les 24 heures", desc: "Un membre de notre équipe accuse réception de votre message et confirme la bonne prise en compte de votre demande." },
  { time: "Dans les 48 heures", desc: "Nous analysons votre situation et préparons un premier retour personnalisé. Si nécessaire, nous vous posons quelques questions complémentaires." },
  { time: "Dans les 72 heures", desc: "Nous vous proposons un créneau pour un premier échange téléphonique ou visio de 45 minutes avec un expert Optix Global — sans engagement, sans frais." },
  { time: "Lors du premier échange", desc: "Nous écoutons votre situation en détail, partageons notre lecture de vos enjeux et vous proposons une première orientation stratégique." },
];

const partners = [
  { icon: Briefcase, title: "Investisseurs et fonds d'investissement", desc: "Accompagner la croissance de leurs portefeuilles d'entreprises africaines avec un partenaire stratégique et technologique de confiance." },
  { icon: Users, title: "Incubateurs et accélérateurs", desc: "Offrir à leurs startups un accès à une expertise en transformation stratégique et digitale." },
  { icon: Building2, title: "Institutions et organisations internationales", desc: "Travailler sur le développement économique et la modernisation du tissu entrepreneurial africain." },
  { icon: Handshake, title: "Cabinets et consultants indépendants", desc: "Co-construire des missions avec une équipe spécialisée en technologie et automatisation." },
  { icon: Cpu, title: "Éditeurs de solutions technologiques", desc: "Partenaires d'intégration et de déploiement en Afrique." },
];

const faqs = [
  { q: "Combien coûte un accompagnement Optix Global ?", a: "Nos tarifs varient selon la nature, la durée et la complexité de la mission. Nous travaillons avec des PME, des startups et des grandes organisations — notre modèle de tarification est conçu pour être accessible et proportionnel à la valeur créée. Lors de votre premier échange, nous vous présenterons les différentes options disponibles." },
  { q: "Intervenez-vous dans toute l'Afrique ?", a: "Oui. Nous accompagnons des organisations à travers tout le continent africain. Nos interventions peuvent se faire en présentiel selon votre localisation ou entièrement à distance grâce à nos outils de collaboration digitale, sans aucune perte de qualité." },
  { q: "Combien de temps dure une mission type ?", a: "Cela dépend de l'envergure du projet. Un diagnostic peut se réaliser en deux à quatre semaines. Une transformation complète peut s'étaler sur six à dix-huit mois. Nous adaptons toujours la durée à vos objectifs et à vos ressources." },
  { q: "Travaillez-vous avec des startups early-stage ?", a: "Absolument. Nous accompagnons des entreprises à toutes les étapes de leur développement, des startups en phase de lancement jusqu'aux organisations établies cherchant à se réinventer." },
  { q: "Proposez-vous des formations pour nos équipes ?", a: "Oui. La montée en compétence de vos équipes fait partie intégrante de notre approche. Nous ne voulons pas créer de dépendance — nous voulons vous rendre autonomes." },
  { q: "Comment se déroule le premier échange ?", a: "C'est une conversation libre et sans pression. Nous vous écoutons parler de votre entreprise, de vos défis et de vos ambitions. Aucune vente, aucun engagement. Juste une conversation stratégique entre professionnels." },
];

const quotes = [
  "« Je sais que mon entreprise peut faire mieux mais je ne sais pas par où commencer. »",
  "« J'ai entendu parler d'automatisation mais je ne sais pas si c'est fait pour moi. »",
  "« Je veux structurer ma croissance mais je manque de méthode. »",
  "« Je cherche un partenaire de confiance, pas un simple prestataire. »",
];

const socials = [
  { icon: Linkedin, name: "LinkedIn", desc: "Analyses stratégiques, études de cas, insights sur la transformation digitale en Afrique" },
  { icon: Twitter, name: "Twitter / X", desc: "Actualités, tendances technologiques, réflexions sur l'entrepreneuriat africain" },
  { icon: Youtube, name: "YouTube", desc: "Tutoriels, interviews de dirigeants, démonstrations d'outils et webinaires" },
  { icon: Instagram, name: "Instagram", desc: "Coulisses, citations inspirantes, portraits de transformation d'entreprises" },
];

const ContactPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState<Partial<ContactForm>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactForm, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ContactForm;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        full_name: result.data.fullName,
        email: result.data.email,
        phone: result.data.phone,
        company: result.data.company,
        sector: result.data.sector,
        size: result.data.size,
        need: result.data.need,
        message: result.data.message,
        source: result.data.source,
      });
      if (error) throw error;
      toast({
        title: "Message envoyé !",
        description: "Nous vous répondrons dans les 24 heures.",
      });
      setForm({});
    } catch (err) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full rounded-xl border border-white/10 bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 transition-all focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/40";
  const selectClass = "w-full appearance-none rounded-xl border border-white/10 bg-background/60 px-4 py-3 text-sm text-foreground transition-all focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/40";
  const labelClass = "mb-1.5 block text-sm font-semibold text-foreground/80";
  const errorClass = "mt-1 text-xs text-destructive";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
        <VideoBackground src="/videos/globe-network.mp4" poster="/videos/posters/globe-network.png" focus="left" overlay={0.5} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="max-w-3xl">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Contact</span>
            <h1 className="mb-6 font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
              Contactez-<span className="text-aurora">Nous</span>
            </h1>
            <p className="mb-4 font-display text-xl text-foreground/80 italic">
              Chaque grande transformation commence par une conversation.
            </p>
            <p className="text-lg leading-relaxed text-foreground/55">
              Vous avez une question, un projet, une ambition ? Notre équipe est là pour vous écouter,
              vous orienter et vous accompagner vers les bonnes décisions. Ne restez pas seul face à vos défis — parlons-en.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Avant de nous contacter */}
      <section className="relative overflow-hidden border-t border-white/5 bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-4xl">
            <h2 className="mb-4 text-center font-display text-3xl md:text-5xl">
              Avant de nous <span className="text-brand">contacter</span>
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-relaxed text-foreground/55">
              Pas besoin d'avoir tout figé avant de nous écrire. Nous recevons des messages de dirigeants qui nous disent :
            </p>
            <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
              {quotes.map((q, i) => (
                <Reveal key={i} delay={i * 0.08} className="h-full">
                  <TiltCard className="group h-full" max={6}>
                    <div className="glass glow-border h-full rounded-2xl p-6 text-sm italic leading-relaxed text-foreground/65">
                      {q}
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-center font-semibold text-foreground">
              Si l'un de ces messages vous ressemble, écrivez-nous.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Formulaire */}
      <section className="relative overflow-hidden py-24 lg:py-32" id="formulaire">
        <AuroraBackground grid={false} intensity={0.6} />
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Formulaire</span>
              <h2 className="mb-8 font-display text-3xl md:text-5xl">
                Parlons de votre <span className="text-aurora">projet</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass glow-border rounded-2xl p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nom complet</label>
                      <input type="text" placeholder="Prénom et nom" className={inputClass} value={form.fullName || ""} onChange={(e) => handleChange("fullName", e.target.value)} />
                      {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Adresse e-mail professionnelle</label>
                      <input type="email" placeholder="votre@email.com" className={inputClass} value={form.email || ""} onChange={(e) => handleChange("email", e.target.value)} />
                      {errors.email && <p className={errorClass}>{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Numéro de téléphone</label>
                      <input type="tel" placeholder="Avec indicatif pays" className={inputClass} value={form.phone || ""} onChange={(e) => handleChange("phone", e.target.value)} />
                      {errors.phone && <p className={errorClass}>{errors.phone}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Nom de votre entreprise</label>
                      <input type="text" placeholder="Raison sociale ou nom commercial" className={inputClass} value={form.company || ""} onChange={(e) => handleChange("company", e.target.value)} />
                      {errors.company && <p className={errorClass}>{errors.company}</p>}
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-3">
                    <div>
                      <label className={labelClass}>Secteur d'activité</label>
                      <select className={selectClass} value={form.sector || ""} onChange={(e) => handleChange("sector", e.target.value)}>
                        <option value="">Sélectionner...</option>
                        {sectors.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.sector && <p className={errorClass}>{errors.sector}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Taille de l'organisation</label>
                      <select className={selectClass} value={form.size || ""} onChange={(e) => handleChange("size", e.target.value)}>
                        <option value="">Sélectionner...</option>
                        {sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.size && <p className={errorClass}>{errors.size}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Besoin principal</label>
                      <select className={selectClass} value={form.need || ""} onChange={(e) => handleChange("need", e.target.value)}>
                        <option value="">Sélectionner...</option>
                        {needs.map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                      {errors.need && <p className={errorClass}>{errors.need}</p>}
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Décrivez votre situation ou votre projet</label>
                    <textarea rows={5} placeholder="Partagez librement ce que vous vivez, ce que vous souhaitez accomplir ou les défis que vous rencontrez..." className={inputClass} value={form.message || ""} onChange={(e) => handleChange("message", e.target.value)} />
                    {errors.message && <p className={errorClass}>{errors.message}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>Comment avez-vous connu Optix Global ?</label>
                    <select className={selectClass} value={form.source || ""} onChange={(e) => handleChange("source", e.target.value)}>
                      <option value="">Sélectionner...</option>
                      {sources.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.source && <p className={errorClass}>{errors.source}</p>}
                  </div>

                  <MagneticButton>
                    <button type="submit" disabled={submitting} className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft disabled:opacity-50">
                      {submitting ? "Envoi en cours..." : "Envoyer ma demande"}
                      {!submitting && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
                    </button>
                  </MagneticButton>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Ce qui se passe après */}
      <section className="relative overflow-hidden border-t border-white/5 bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Processus</span>
            <h2 className="font-display text-3xl md:text-5xl">
              Ce qui se passe <span className="text-brand">après</span> votre envoi
            </h2>
          </Reveal>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map((t, i) => (
              <Reveal key={i} delay={i * 0.1} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <Clock size={18} />
                    </div>
                    <h3 className="mb-2 font-display text-lg text-accent">{t.time}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{t.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic gratuit */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <AuroraBackground grid intensity={1} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/20">
              <Calendar size={26} />
            </div>
            <h2 className="mb-4 font-display text-3xl md:text-5xl">
              45 minutes pour transformer votre vision en <span className="text-aurora">plan d'action.</span>
            </h2>
            <p className="mb-8 leading-relaxed text-foreground/60">
              Réservez directement un créneau pour un diagnostic stratégique gratuit avec l'un de nos experts.
            </p>
            <div className="mx-auto mb-8 max-w-lg space-y-3 text-left">
              {[
                "Analysons votre situation actuelle avec vous",
                "Identifions vos principaux leviers de performance",
                "Évaluons votre potentiel de transformation digitale et d'automatisation",
                "Vous proposons une première orientation sans jargon ni pression commerciale",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span className="text-sm text-foreground/75">{item}</span>
                </div>
              ))}
            </div>
            <p className="mb-8 text-sm text-foreground/45">
              Ce diagnostic est offert. Aucun engagement. Vous repartez avec au moins deux ou trois idées concrètes à appliquer immédiatement.
            </p>
            <MagneticButton>
              <a href="mailto:contact@optixglobal.africa?subject=Réservation diagnostic gratuit" className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft">
                Réserver mon créneau de diagnostic
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </MagneticButton>
          </Reveal>
        </div>
      </section>

      {/* Coordonnées + Réseaux */}
      <section className="relative overflow-hidden border-t border-white/5 bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Coordonnées */}
            <Reveal x={-24} y={0}>
              <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Coordonnées</span>
              <h2 className="mb-6 font-display text-2xl md:text-3xl">Nos <span className="text-brand">coordonnées</span></h2>
              <div className="space-y-4">
                <div className="glass flex items-center gap-4 rounded-xl p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20"><Mail size={18} /></div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Email</p>
                    <a href="mailto:contact@optixglobal.africa" className="text-sm text-foreground/55 transition-colors hover:text-accent">contact@optixglobal.africa</a>
                  </div>
                </div>
                <div className="glass flex items-center gap-4 rounded-xl p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20"><Globe size={18} /></div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Site web</p>
                    <p className="text-sm text-foreground/55">www.optixglobal.africa</p>
                  </div>
                </div>
                <div className="glass flex items-center gap-4 rounded-xl p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20"><Clock size={18} /></div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Disponibilité</p>
                    <p className="text-sm text-foreground/55">Lun-Ven, 8h00 – 18h00 (heure d'Afrique Centrale)</p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Réseaux sociaux */}
            <Reveal x={24} y={0}>
              <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Réseaux</span>
              <h2 className="mb-6 font-display text-2xl md:text-3xl">Suivez-<span className="text-aurora">nous</span></h2>
              <div className="space-y-4">
                {socials.map((s, i) => (
                  <div key={i} className="glass group flex items-center gap-4 rounded-xl border border-white/10 p-4 transition-all hover:border-accent/30">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <s.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{s.name}</p>
                      <p className="text-xs text-foreground/55">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <AuroraBackground grid intensity={0.7} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Partenariats</span>
            <h2 className="font-display text-3xl md:text-5xl">
              Vous êtes un partenaire <span className="text-brand">potentiel</span> ?
            </h2>
          </Reveal>
          <div className="mx-auto mb-10 grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {partners.map((p, i) => (
              <Reveal key={i} delay={i * 0.08} className="h-full">
                <TiltCard className="group h-full" max={8}>
                  <div className="glass glow-border h-full rounded-2xl p-6 md:p-8">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <p.icon size={18} />
                    </div>
                    <h3 className="mb-2 font-display text-lg">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/55">{p.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <p className="text-center text-sm text-foreground/55">
            Écrivez-nous directement à{" "}
            <a href="mailto:partenariats@optixglobal.africa" className="font-semibold text-accent hover:underline">
              partenariats@optixglobal.africa
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative overflow-hidden border-t border-white/5 bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">FAQ</span>
            <h2 className="font-display text-3xl md:text-5xl">
              Questions <span className="text-brand">fréquentes</span>
            </h2>
          </Reveal>
          <div className="mx-auto max-w-3xl space-y-3">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="glass overflow-hidden rounded-2xl border border-white/10">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-white/5"
                  >
                    <span className="pr-4 text-sm font-semibold text-foreground">{faq.q}</span>
                    {openFaq === i ? <ChevronUp size={18} className="shrink-0 text-accent" /> : <ChevronDown size={18} className="shrink-0 text-foreground/40" />}
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5">
                      <p className="text-sm leading-relaxed text-foreground/55">{faq.a}</p>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Un mot de l'équipe */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <AuroraBackground grid={false} intensity={0.6} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/20">
              <MessageSquare size={22} />
            </div>
            <h3 className="mb-4 font-display text-2xl">Un mot de notre équipe</h3>
            <p className="mb-4 leading-relaxed text-foreground/60">
              Nous lisons chaque message avec attention et nous prenons le temps de vous répondre de manière personnalisée.
              Parce que derrière chaque message, il y a une entreprise, une équipe, des ambitions et parfois des inquiétudes.
              Et c'est exactement ce que nous sommes là pour accompagner.
            </p>
            <p className="font-display font-bold text-accent">À très bientôt.</p>
            <p className="text-sm italic text-foreground/45">L'équipe Optix Global</p>
          </Reveal>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden border-t border-white/5 bg-card/40 py-24 lg:py-32">
        <div className="container relative z-10 mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-3xl md:text-5xl">
              Prêt à franchir le <span className="text-aurora">premier pas</span> ?
            </h2>
            <p className="mb-10 text-foreground/55">
              Remplissez le formulaire ci-dessus, réservez votre diagnostic gratuit ou écrivez-nous directement.
              La transformation de votre entreprise commence aujourd'hui.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <MagneticButton>
                <Link to="/services" className="inline-flex items-center justify-center gap-3 rounded-full glass px-8 py-4 text-sm font-semibold uppercase tracking-wider text-foreground transition-all hover:border-accent/30">
                  Retour aux services
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link to="/outils" className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft">
                  Découvrir nos outils gratuits
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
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

export default ContactPage;
