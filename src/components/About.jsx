import { useLanguage } from "../i18n/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="nosotros" className="py-24 px-6 bg-bg-secondary">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Image placeholder */}
        <div className="relative aspect-[4/5] bg-bg-tertiary rounded-sm overflow-hidden border border-border-subtle flex items-center justify-center order-2 md:order-2">
          <span className="text-text-secondary/40 text-sm tracking-widest uppercase">
            {t("about.photoAlt")}
          </span>
        </div>

        {/* Text */}
        <div className="order-1 md:order-1">
          <p className="text-gold text-xs uppercase tracking-widest">
            {t("about.eyebrow")}
          </p>
          <h2 className="mt-3 font-heading text-3xl md:text-4xl text-text-primary leading-snug">
            {t("about.title")}
          </h2>
          <p className="mt-6 text-text-secondary leading-relaxed">
            {t("about.text")}
          </p>

          {/* Badges */}
          <div className="mt-8 flex flex-wrap gap-3">
            {t("about.badges").map((badge) => (
              <span
                key={badge}
                className="border border-gold/40 text-gold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
