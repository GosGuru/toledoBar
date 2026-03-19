import { useState } from "react";
import { GlassWater, ChevronDown } from "lucide-react";
import barMenu from "../data/barMenu";
import { useLanguage } from "../i18n/LanguageContext";

function DrinkRow({ item }) {
  return (
    <div className="flex items-start justify-between gap-3 py-3 border-b border-border-subtle/50 last:border-b-0">
      <div className="flex-1 min-w-0">
        <p className="text-text-primary text-sm font-medium">{item.name}</p>
        <p className="text-text-secondary text-xs mt-0.5">{item.desc}</p>
      </div>
      <span className="text-gold font-semibold text-sm whitespace-nowrap shrink-0">
        {item.price}
      </span>
    </div>
  );
}

function BarSection({ section, categoryName }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-border-subtle rounded-sm overflow-hidden bg-bg-tertiary/30 transition-colors duration-300">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-bg-tertiary/50 transition-colors duration-200"
      >
        <div>
          <h3 className="font-heading text-lg text-text-primary">
            {categoryName}
          </h3>
          {section.subtitle && (
            <span className="text-text-secondary text-xs">{section.subtitle}</span>
          )}
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {section.note && (
            <span className="text-text-secondary/60 text-[10px] uppercase tracking-wider hidden sm:inline">
              {section.note}
            </span>
          )}
          <ChevronDown
            size={18}
            className={`text-text-secondary transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      <div
        className={`transition-all duration-400 overflow-hidden ${
          open ? "max-h-[3000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-5">
          {section.items.map((item, i) => (
            <DrinkRow key={`${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TheBar() {
  const { t } = useLanguage();

  return (
    <section id="elbar" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-14">
          <GlassWater className="mx-auto text-gold mb-4" size={32} />
          <p className="text-gold text-xs uppercase tracking-widest">
            {t("barSection.eyebrow")}
          </p>
          <h2 className="mt-2 font-heading text-3xl md:text-4xl text-text-primary">
            {t("barSection.title")}
          </h2>
          <p className="mt-4 text-text-secondary text-sm max-w-md mx-auto">
            {t("barSection.subtitle")}
          </p>
        </div>

        <div className="space-y-3">
          {barMenu.map((section) => (
            <BarSection
              key={section.key}
              section={section}
              categoryName={t(`barSection.${section.key}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
