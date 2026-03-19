import { ChevronDown } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/logo.avif"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-bg-primary/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(10,10,10,0.7)_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="font-heading text-7xl md:text-9xl text-text-primary leading-none tracking-[0.08em] uppercase">
          Toledo
        </h1>

        <p className="mt-3 font-body font-light text-text-secondary text-sm md:text-base tracking-[0.35em] uppercase">
          {t("hero.subtitle")} · Montevideo
        </p>

        {/* Decorative line */}
        <div className="mx-auto mt-8 w-24 h-px bg-gold" />

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/59894867371"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-bg-primary font-medium px-8 py-3 rounded-sm hover:bg-gold-hover transition-colors duration-300"
          >
            {t("hero.cta")}
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 border border-gold text-gold px-8 py-3 rounded-sm hover:bg-gold/10 transition-colors duration-300"
          >
            {t("hero.ctaMenu")}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ChevronDown className="text-gold/60 animate-bounce" size={28} />
      </div>
    </section>
  );
}
