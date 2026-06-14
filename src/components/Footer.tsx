import { Link } from "react-router-dom";
import logoImg from "@/assets/logo-optix-full.png";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      {/* Gradient hairline + soft aurora glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--aurora-gold)/0.12),transparent_65%)] blur-3xl" />

      <div className="container relative z-10 mx-auto px-6 py-16">
        <div className="mb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src={logoImg} alt="Optix Global" className="mb-4 h-12 w-auto rounded-lg" />
            <p className="text-sm leading-relaxed text-primary-foreground/60">
              Catalyseur de performance. Architecte stratégique. Accélérateur d'innovation.
              Partenaire de transformation durable.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-accent">Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Transformation Digitale</li>
              <li>Automatisation & IA</li>
              <li>Stratégie d'Entreprise</li>
              <li>Optimisation Opérationnelle</li>
              <li>Performance Financière</li>
            </ul>
          </div>

          {/* Secteurs */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-accent">Secteurs</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Services Financiers</li>
              <li>Commerce & Distribution</li>
              <li>Agriculture</li>
              <li>Industrie</li>
              <li>Santé</li>
              <li>PME & Startups</li>
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-accent">Entreprise</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/a-propos" className="transition-colors hover:text-accent">À Propos</Link></li>
              <li><Link to="/methode" className="transition-colors hover:text-accent">Notre Méthode</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-accent">Services</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-accent">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8">
          <p className="text-center text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} Optix Global — OptiX FutureTech. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
