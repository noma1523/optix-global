import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { Mail, MailOpen, ArrowLeft, Clock, Building2, User, Phone, Briefcase, LogOut, Inbox } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuroraBackground from "@/components/effects/AuroraBackground";
import Reveal from "@/components/effects/Reveal";
import MagneticButton from "@/components/effects/MagneticButton";

interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  company: string;
  sector: string;
  size: string;
  need: string;
  message: string;
  source: string;
  is_read: boolean;
  created_at: string;
}

const AdminMessages = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };
  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setMessages(data as ContactMessage[]);
    setLoading(false);
  };

  const markAsRead = async (msg: ContactMessage) => {
    if (!msg.is_read) {
      await supabase.from("contact_messages").update({ is_read: true }).eq("id", msg.id);
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m)));
    }
    setSelected(msg);
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden py-12 lg:py-16">
        <AuroraBackground grid intensity={1} />

        <div className="container relative z-10 mx-auto px-6">
          {/* Header */}
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/"
                  aria-label="Retour à l'accueil"
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-foreground/70 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ArrowLeft size={18} />
                </Link>
                <div>
                  <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                    Espace administration
                  </span>
                  <h1 className="font-display text-3xl font-light tracking-tight text-foreground md:text-5xl">
                    Messages <span className="text-brand">reçus</span>
                  </h1>
                </div>
                {unreadCount > 0 && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow-glow">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-foreground/70 opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-foreground" />
                    </span>
                    {unreadCount} non lu{unreadCount > 1 ? "s" : ""}
                  </span>
                )}
              </div>

              <MagneticButton strength={0.25}>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <LogOut size={16} /> Déconnexion
                </button>
              </MagneticButton>
            </div>
          </Reveal>

          {/* Content */}
          <div className="mt-10">
            {loading ? (
              <div className="glass glow-border rounded-2xl p-10 text-center">
                <p className="animate-pulse text-foreground/55">Chargement...</p>
              </div>
            ) : messages.length === 0 ? (
              <Reveal>
                <div className="glass glow-border rounded-2xl py-20 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/20">
                    <Inbox size={28} />
                  </div>
                  <p className="text-foreground/55">Aucun message pour le moment.</p>
                </div>
              </Reveal>
            ) : (
              <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
                {/* List */}
                <Reveal x={-16}>
                  <div className="max-h-[80vh] space-y-3 overflow-y-auto pr-1">
                    {messages.map((msg, i) => (
                      <motion.button
                        key={msg.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: Math.min(i * 0.03, 0.3) }}
                        onClick={() => markAsRead(msg)}
                        className={`group w-full rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          selected?.id === msg.id
                            ? "border-accent/60 bg-accent/10 shadow-glow-soft"
                            : msg.is_read
                            ? "glass border-white/10 hover:border-accent/30"
                            : "border-accent/30 bg-accent/[0.06] hover:border-accent/50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {msg.is_read ? (
                              <MailOpen size={14} className="shrink-0 text-foreground/40" />
                            ) : (
                              <Mail size={14} className="shrink-0 text-accent" />
                            )}
                            <span
                              className={`text-sm ${
                                msg.is_read ? "font-normal text-foreground/80" : "font-bold text-foreground"
                              }`}
                            >
                              {msg.full_name}
                            </span>
                          </div>
                          <span className="whitespace-nowrap text-[10px] text-foreground/40">
                            {formatDate(msg.created_at)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-foreground/55">
                          {msg.company} — {msg.need}
                        </p>
                        <p className="mt-1 line-clamp-1 text-xs text-foreground/40">{msg.message}</p>
                      </motion.button>
                    ))}
                  </div>
                </Reveal>

                {/* Detail */}
                {selected ? (
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                    className="relative"
                  >
                    <div className="glass glow-border rounded-2xl p-6 md:p-8">
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="font-display text-2xl font-light tracking-tight text-foreground md:text-3xl">
                          {selected.full_name}
                        </h2>
                        <span className="inline-flex items-center gap-1.5 text-xs text-foreground/45">
                          <Clock size={12} className="text-accent" /> {formatDate(selected.created_at)}
                        </span>
                      </div>

                      <div className="mb-8 grid gap-4 sm:grid-cols-2">
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                            <Mail size={15} />
                          </span>
                          <a
                            href={`mailto:${selected.email}`}
                            className="break-all text-accent transition-colors hover:text-foreground hover:underline"
                          >
                            {selected.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                            <Phone size={15} />
                          </span>
                          <a
                            href={`tel:${selected.phone}`}
                            className="text-accent transition-colors hover:text-foreground hover:underline"
                          >
                            {selected.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                            <Building2 size={15} />
                          </span>
                          <span className="text-foreground/80">{selected.company}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                            <User size={15} />
                          </span>
                          <span className="text-foreground/80">{selected.size}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                            <Briefcase size={15} />
                          </span>
                          <span className="text-foreground/80">{selected.sector}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-foreground/45">
                          Source : {selected.source}
                        </div>
                      </div>

                      <div className="mb-6">
                        <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                          Besoin
                        </h3>
                        <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent ring-1 ring-accent/20">
                          {selected.need}
                        </span>
                      </div>

                      <div>
                        <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                          Message
                        </h3>
                        <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/80">
                          {selected.message}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="glass glow-border flex items-center justify-center rounded-2xl p-10">
                    <div className="text-center">
                      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                        <MailOpen size={20} />
                      </div>
                      <p className="text-sm text-foreground/55">Sélectionnez un message pour le lire.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AdminMessages;
