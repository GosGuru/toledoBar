import { useState } from "react";
import { Menu, X } from "lucide-react";
import useScrollNav from "../hooks/useScrollNav";
import { useLanguage } from "../i18n/LanguageContext";

const linkKeys = [
  { key: "inicio", href: "#hero" },
  { key: "tapas", href: "#menu" },
  { key: "postres", href: "#menu" },
  { key: "elBar", href: "#elbar" },
  { key: "wineBar", href: "#winebar" },
];

function FlagUY({ size = 20 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width={size} height={size * 0.67} className="rounded-sm">
      <rect width="900" height="600" fill="#fff"/>
      <rect y="0" width="900" height="66.67" fill="#0038a8"/>
      <rect y="133.33" width="900" height="66.67" fill="#0038a8"/>
      <rect y="266.67" width="900" height="66.67" fill="#0038a8"/>
      <rect y="400" width="900" height="66.67" fill="#0038a8"/>
      <rect y="533.33" width="900" height="66.67" fill="#0038a8"/>
      <rect width="300" height="300" fill="#fff"/>
      <circle cx="150" cy="150" r="60" fill="#f5c542" stroke="#c9a84c" strokeWidth="4"/>
    </svg>
  );
}

function FlagUS({ size = 20 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 100" width={size} height={size * 0.53} className="rounded-sm">
      <rect width="190" height="100" fill="#bf0a30"/>
      <rect y="7.69" width="190" height="7.69" fill="#fff"/>
      <rect y="23.08" width="190" height="7.69" fill="#fff"/>
      <rect y="38.46" width="190" height="7.69" fill="#fff"/>
      <rect y="53.85" width="190" height="7.69" fill="#fff"/>
      <rect y="69.23" width="190" height="7.69" fill="#fff"/>
      <rect y="84.62" width="190" height="7.69" fill="#fff"/>
      <rect width="76" height="53.85" fill="#002868"/>
    </svg>
  );
}

export default function Navbar() {
  const scrolled = useScrollNav();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const { lang, toggleLang, t } = useLanguage();

  function scrollTo(e, href, key) {
    e.preventDefault();
    setOpen(false);
    setActive(key);
    if (href === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Top row: language switcher + centered logo */}
        <div className="relative flex items-center justify-center py-5">
          {/* Centered logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-center"
          >
            <span className={`font-heading text-3xl md:text-4xl tracking-[0.15em] uppercase transition-colors duration-500 ${scrolled ? "text-text-primary" : "text-white"}`}>
              Toledo
            </span>
            <span className={`block text-[10px] md:text-xs tracking-[0.35em] uppercase mt-0.5 transition-colors duration-500 ${scrolled ? "text-text-secondary" : "text-white/60"}`}>
              Bar de Tapas
            </span>
          </a>

          {/* Language switcher — top right */}
          <button
            onClick={toggleLang}
            className={`absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1.5 transition-colors duration-300 ${scrolled ? "text-text-secondary hover:text-text-primary" : "text-white/60 hover:text-white"}`}
            aria-label="Toggle language"
          >
            {lang === "es" ? <FlagUY size={22} /> : <FlagUS size={22} />}
            <span className="text-[10px] uppercase tracking-wider hidden sm:inline">
              {lang === "es" ? "ES" : "EN"}
            </span>
          </button>

          {/* Mobile Toggle — top left */}
          <button
            onClick={() => setOpen(!open)}
            className={`absolute left-0 top-1/2 -translate-y-1/2 md:hidden transition-colors ${scrolled ? "text-text-primary hover:text-gold" : "text-white hover:text-white/80"}`}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Desktop nav links — centered row */}
        <ul className="hidden md:flex items-center justify-center gap-8 pb-4">
          {linkKeys.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                onClick={(e) => scrollTo(e, link.href, link.key)}
                className={`text-sm tracking-wide transition-all duration-300 ${
                  active === link.key
                    ? `pb-0.5 border-b ${scrolled ? "text-text-primary border-text-primary" : "text-white border-white"}`
                    : scrolled ? "text-text-secondary hover:text-text-primary" : "text-white/60 hover:text-white"
                }`}
              >
                {t(`nav.${link.key}`)}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="px-6 pb-6 space-y-4 bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle">
          {linkKeys.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                onClick={(e) => scrollTo(e, link.href, link.key)}
                className={`block transition-colors duration-300 ${
                  active === link.key
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-gold"
                }`}
              >
                {t(`nav.${link.key}`)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
