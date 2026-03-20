import { ChevronDown } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/hero.webp"
          alt="Toledo Bar de Tapas"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1E321F]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(20,30,20,0.8)_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="font-heading text-7xl md:text-9xl text-white leading-none tracking-[0.08em] uppercase">
          Toledo
        </h1>

        <p className="mt-3 font-body font-light text-white/70 text-sm md:text-base tracking-[0.35em] uppercase">
          {t("hero.subtitle")} · Montevideo
        </p>

        {/* Decorative line */}
        <div className="mx-auto mt-8 w-24 h-px bg-white/40" />

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/59894867371"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-gold font-medium px-8 py-3 rounded-sm hover:bg-white/90 transition-colors duration-300"
          >
            {t("hero.cta")}
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 border border-white/70 text-white px-8 py-3 rounded-sm hover:bg-white/10 transition-colors duration-300"
          >
            {t("hero.ctaMenu")}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ChevronDown className="text-white/60 animate-bounce" size={28} />
      </div>
    </section>
  );
}
