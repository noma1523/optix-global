import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, FileText, Download, ChevronRight } from "lucide-react";
import AuroraBackground from "@/components/effects/AuroraBackground";
import Reveal from "@/components/effects/Reveal";
import MagneticButton from "@/components/effects/MagneticButton";

const steps = [
  { title: "Informations générales", fields: ["projectName", "sector", "location", "foundingDate"] },
  { title: "Résumé exécutif", fields: ["vision", "problem", "solution"] },
  { title: "Analyse de marché", fields: ["targetMarket", "marketSize", "competitors"] },
  { title: "Modèle économique", fields: ["revenueModel", "pricing", "channels"] },
  { title: "Plan opérationnel", fields: ["team", "milestones", "resources"] },
  { title: "Projections financières", fields: ["revenue12m", "costs12m", "fundingNeeded"] },
];

const fieldLabels: Record<string, { label: string; placeholder: string; type: "input" | "textarea" | "select" }> = {
  projectName: { label: "Nom du projet", placeholder: "Ex: TechPay Africa", type: "input" },
  sector: { label: "Secteur d'activité", placeholder: "Ex: Fintech, Agritech, Santé...", type: "input" },
  location: { label: "Pays / Région", placeholder: "Ex: Cameroun, Afrique de l'Ouest", type: "input" },
  foundingDate: { label: "Date de création (ou prévue)", placeholder: "Ex: Janvier 2025", type: "input" },
  vision: { label: "Votre vision en une phrase", placeholder: "Quelle est l'ambition ultime de votre projet ?", type: "textarea" },
  problem: { label: "Le problème que vous résolvez", placeholder: "Décrivez le problème principal auquel vous répondez...", type: "textarea" },
  solution: { label: "Votre solution", placeholder: "Comment votre produit/service résout-il ce problème ?", type: "textarea" },
  targetMarket: { label: "Marché cible", placeholder: "Qui sont vos clients idéaux ? Décrivez votre segment...", type: "textarea" },
  marketSize: { label: "Taille du marché estimée", placeholder: "Ex: 500M$ en Afrique de l'Ouest", type: "input" },
  competitors: { label: "Principaux concurrents", placeholder: "Listez vos concurrents directs et indirects...", type: "textarea" },
  revenueModel: { label: "Modèle de revenus", placeholder: "Comment générez-vous des revenus ? (abonnement, commission, vente...)", type: "textarea" },
  pricing: { label: "Stratégie de tarification", placeholder: "Vos prix et votre positionnement tarifaire", type: "textarea" },
  channels: { label: "Canaux de distribution", placeholder: "Comment atteignez-vous vos clients ?", type: "textarea" },
  team: { label: "Équipe fondatrice", placeholder: "Présentez les membres clés de votre équipe...", type: "textarea" },
  milestones: { label: "Jalons clés (12 prochains mois)", placeholder: "Listez vos objectifs principaux...", type: "textarea" },
  resources: { label: "Ressources nécessaires", placeholder: "De quoi avez-vous besoin ? (humain, technique, financier)", type: "textarea" },
  revenue12m: { label: "Revenus prévisionnels (12 mois)", placeholder: "Ex: 50 000 €", type: "input" },
  costs12m: { label: "Coûts prévisionnels (12 mois)", placeholder: "Ex: 35 000 €", type: "input" },
  fundingNeeded: { label: "Financement recherché", placeholder: "Ex: 100 000 €", type: "input" },
};

const GenerateurBusinessPlan = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [generated, setGenerated] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const canProceed = steps[currentStep].fields.every(f => (formData[f] || "").trim().length > 0);

  const inputClass = "w-full rounded-xl border border-white/10 bg-background/40 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 noise">
        <AuroraBackground grid intensity={1} />
        <div className="container relative z-10 mx-auto px-6">
          <Reveal>
            <Link to="/outils" className="mb-6 inline-flex items-center gap-2 text-sm text-foreground/50 transition-colors hover:text-accent">
              <ArrowLeft size={16} /> Retour aux outils
            </Link>
            <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
              Outil
            </span>
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <FileText size={24} />
              </div>
              <h1 className="font-display text-3xl md:text-5xl">
                Générateur de <span className="text-aurora">Business Plan</span>
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-foreground/55">
              Remplissez les 6 étapes pour générer votre business plan structuré et professionnel.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="relative overflow-hidden py-16 lg:py-20">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-2xl">
            {!generated ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass glow-border rounded-2xl p-6 md:p-10"
              >
                {/* Steps indicator */}
                <div className="mb-8 flex gap-2">
                  {steps.map((s, i) => (
                    <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= currentStep ? "bg-accent" : "bg-white/10"}`} />
                  ))}
                </div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Étape {currentStep + 1} sur {steps.length}</p>
                <h2 className="mb-8 font-display text-2xl md:text-3xl">{steps[currentStep].title}</h2>

                <div className="space-y-5">
                  {steps[currentStep].fields.map(field => {
                    const f = fieldLabels[field];
                    return (
                      <div key={field}>
                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">{f.label}</label>
                        {f.type === "textarea" ? (
                          <textarea rows={3} className={inputClass} placeholder={f.placeholder} value={formData[field] || ""} onChange={e => handleChange(field, e.target.value)} />
                        ) : (
                          <input type="text" className={inputClass} placeholder={f.placeholder} value={formData[field] || ""} onChange={e => handleChange(field, e.target.value)} />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-10 flex justify-between">
                  <button onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0} className="rounded-full glass px-6 py-3 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground disabled:opacity-30">
                    Précédent
                  </button>
                  {currentStep < steps.length - 1 ? (
                    <button onClick={() => canProceed && setCurrentStep(currentStep + 1)} className={`inline-flex items-center gap-1 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-glow transition-all ${canProceed ? "hover:shadow-glow-soft" : "cursor-not-allowed opacity-40"}`}>
                      Suivant <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button onClick={() => canProceed && setGenerated(true)} className={`inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-glow transition-all ${canProceed ? "hover:shadow-glow-soft" : "cursor-not-allowed opacity-40"}`}>
                      Générer mon Business Plan
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="mb-10 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/20">
                    <FileText size={32} />
                  </div>
                  <h2 className="mb-2 font-display text-3xl md:text-4xl">Votre <span className="text-brand">Business Plan</span></h2>
                  <p className="text-foreground/55">Généré pour : <strong className="text-foreground">{formData.projectName}</strong></p>
                </div>

                {/* Generated document */}
                <div className="glass glow-border space-y-8 rounded-2xl p-8 md:p-12">
                  <div className="border-b border-white/10 pb-8 text-center">
                    <h3 className="font-display text-2xl">{formData.projectName}</h3>
                    <p className="text-sm text-foreground/55">{formData.sector} — {formData.location}</p>
                    <p className="mt-1 text-xs text-foreground/40">Créé le {new Date().toLocaleDateString("fr-FR")}</p>
                  </div>

                  <div>
                    <h4 className="mb-3 font-display text-lg text-accent">1. Résumé Exécutif</h4>
                    <p className="mb-2 text-sm text-foreground/60"><strong className="text-foreground/80">Vision :</strong> {formData.vision}</p>
                    <p className="mb-2 text-sm text-foreground/60"><strong className="text-foreground/80">Problème :</strong> {formData.problem}</p>
                    <p className="text-sm text-foreground/60"><strong className="text-foreground/80">Solution :</strong> {formData.solution}</p>
                  </div>

                  <div>
                    <h4 className="mb-3 font-display text-lg text-accent">2. Analyse de Marché</h4>
                    <p className="mb-2 text-sm text-foreground/60"><strong className="text-foreground/80">Marché cible :</strong> {formData.targetMarket}</p>
                    <p className="mb-2 text-sm text-foreground/60"><strong className="text-foreground/80">Taille du marché :</strong> {formData.marketSize}</p>
                    <p className="text-sm text-foreground/60"><strong className="text-foreground/80">Concurrents :</strong> {formData.competitors}</p>
                  </div>

                  <div>
                    <h4 className="mb-3 font-display text-lg text-accent">3. Modèle Économique</h4>
                    <p className="mb-2 text-sm text-foreground/60"><strong className="text-foreground/80">Revenus :</strong> {formData.revenueModel}</p>
                    <p className="mb-2 text-sm text-foreground/60"><strong className="text-foreground/80">Tarification :</strong> {formData.pricing}</p>
                    <p className="text-sm text-foreground/60"><strong className="text-foreground/80">Distribution :</strong> {formData.channels}</p>
                  </div>

                  <div>
                    <h4 className="mb-3 font-display text-lg text-accent">4. Plan Opérationnel</h4>
                    <p className="mb-2 text-sm text-foreground/60"><strong className="text-foreground/80">Équipe :</strong> {formData.team}</p>
                    <p className="mb-2 text-sm text-foreground/60"><strong className="text-foreground/80">Jalons :</strong> {formData.milestones}</p>
                    <p className="text-sm text-foreground/60"><strong className="text-foreground/80">Ressources :</strong> {formData.resources}</p>
                  </div>

                  <div>
                    <h4 className="mb-3 font-display text-lg text-accent">5. Projections Financières</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="rounded-xl border border-white/10 bg-background/40 p-4 text-center">
                        <p className="text-xs text-foreground/40">Revenus 12 mois</p>
                        <p className="font-display text-lg text-accent">{formData.revenue12m}</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-background/40 p-4 text-center">
                        <p className="text-xs text-foreground/40">Coûts 12 mois</p>
                        <p className="font-display text-lg text-foreground">{formData.costs12m}</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-background/40 p-4 text-center">
                        <p className="text-xs text-foreground/40">Financement</p>
                        <p className="font-display text-lg text-brand">{formData.fundingNeeded}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <MagneticButton>
                    <Link to="/contact" className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft">
                      Affiner avec un expert <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </MagneticButton>
                  <button onClick={() => window.print()} className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground">
                    <Download size={18} /> Imprimer / PDF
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

export default GenerateurBusinessPlan;
