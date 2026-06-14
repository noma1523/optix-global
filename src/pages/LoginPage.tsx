import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import AuroraBackground from "@/components/effects/AuroraBackground";
import Reveal from "@/components/effects/Reveal";
import MagneticButton from "@/components/effects/MagneticButton";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      toast({
        title: "Erreur de connexion",
        description: error.message,
        variant: "destructive",
      });
    } else {
      navigate("/admin/messages");
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24 noise">
      <AuroraBackground grid intensity={1} />

      <div className="container relative z-10 mx-auto flex justify-center">
        <Reveal className="w-full max-w-md">
          <div className="relative">
            <div className="glass-strong glow-border rounded-2xl p-8 md:p-10">
              {/* En-tête */}
              <div className="mb-10 text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent shadow-glow ring-1 ring-accent/20"
                >
                  <Lock size={24} />
                </motion.div>
                <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                  Accès réservé
                </span>
                <h1 className="font-display text-3xl font-light text-foreground md:text-4xl">
                  Espace <span className="text-brand font-medium">Admin</span>
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-foreground/55">
                  Connectez-vous pour accéder aux messages.
                </p>
              </div>

              {/* Formulaire */}
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-foreground/70"
                  >
                    Email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-background/40 px-4 py-3 text-sm text-foreground transition-colors placeholder:text-foreground/30 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
                    placeholder="admin@optixglobal.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-foreground/70"
                  >
                    Mot de passe
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-white/10 bg-background/40 px-4 py-3 text-sm text-foreground transition-colors placeholder:text-foreground/30 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
                    placeholder="••••••••"
                  />
                </div>
                <MagneticButton className="block w-full" strength={0.2}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground shadow-glow transition-all hover:shadow-glow-soft disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? "Connexion..." : "Se connecter"}
                    {!loading && (
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    )}
                  </button>
                </MagneticButton>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default LoginPage;
