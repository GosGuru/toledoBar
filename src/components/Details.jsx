import {
  Accessibility,
  UtensilsCrossed,
  Star,
  TrendingUp,
  Wine,
  CalendarCheck,
  CreditCard,
  Baby,
  CarFront,
  Sofa,
  Users,
  Sparkles,
  Coffee,
  Wrench,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const icons = [
  Accessibility,
  UtensilsCrossed,
  Star,
  TrendingUp,
  Wine,
  Coffee,
  Wrench,
  Sparkles,
  Users,
  CalendarCheck,
  CreditCard,
  Baby,
  CarFront,
];

export default function Details() {
  const { t } = useLanguage();
  const categories = t("details.categories");

  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <p className="text-gold text-xs uppercase tracking-widest text-center">
          {t("details.eyebrow")}
        </p>
        <h2 className="mt-2 font-heading text-3xl md:text-4xl text-text-primary text-center">
          {t("details.title")}
        </h2>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => {
            const Icon = icons[idx] || Star;
            return (
              <div
                key={cat.title}
                className="border border-border-subtle rounded-sm p-6 bg-bg-tertiary/30 hover:border-gold/20 transition-colors duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="text-gold shrink-0" size={20} />
                  <h3 className="font-heading text-lg text-text-primary">
                    {cat.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed"
                    >
                      <span className="text-gold/60 mt-1.5 shrink-0 block w-1 h-1 rounded-full bg-gold/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
