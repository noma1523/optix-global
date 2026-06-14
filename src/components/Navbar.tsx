import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logoImg from "@/assets/logo-optix-full.png";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Méthode", href: "/methode" },
  { label: "Secteurs", href: "/secteurs" },
  { label: "Outils", href: "/outils" },
  { label: "Contact", href: "/contact" },
];

// Pages with dark hero backgrounds
const darkHeroPages = ["/", "/a-propos", "/services", "/methode", "/outils", "/contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const hasDarkHero = darkHeroPages.includes(location.pathname);
  const isLight = scrolled || !hasDarkHero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border dark:border-white/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between h-16 lg:h-20">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoImg} alt="Optix Global" className={`h-9`} />
          <span className={`text-lg font-semibold tracking-wide transition-colors font-heading dark:font-display dark:!text-foreground ${isLight ? "text-primary" : "text-primary-foreground"}`}>
            Optix Global
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`relative px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-accent"
                    : isLight
                    ? "text-foreground/70 hover:text-primary"
                    : "text-primary-foreground/70 hover:text-primary-foreground"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-4 right-4 h-[2px] bg-accent"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
          <Link
            to="/contact"
            className={`ml-4 px-6 py-2 text-xs font-semibold uppercase tracking-wider transition-all dark:rounded-full dark:!bg-accent dark:!text-accent-foreground dark:hover:shadow-glow ${
              isLight
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-accent text-accent-foreground hover:bg-accent/90"
            }`}
          >
            Parlons-en
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className={`lg:hidden ${isLight ? "text-foreground" : "text-primary-foreground"}`} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/98 backdrop-blur-xl border-b border-border"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 px-4 text-sm font-medium uppercase tracking-wider transition-colors ${
                    location.pathname === link.href
                      ? "text-accent bg-primary/5"
                      : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold uppercase tracking-wider text-center"
              >
                Parlons-en
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
