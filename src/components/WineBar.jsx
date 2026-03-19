import { useState } from "react";
import { Wine, ChevronDown } from "lucide-react";
import wineBar from "../data/wineBar";
import { useLanguage } from "../i18n/LanguageContext";

function WineRow({ wine }) {
  return (
    <div className="flex items-start justify-between gap-3 py-3 border-b border-border-subtle/50 last:border-b-0">
      <div className="flex-1 min-w-0">
        <p className="text-text-primary text-sm font-medium">{wine.name}</p>
        <p className="text-text-secondary text-xs mt-0.5">{wine.winery}</p>
      </div>
      <div className="text-right shrink-0">
        <span className="text-gold font-semibold text-sm">${wine.price}</span>
        <p className="text-text-secondary/60 text-[10px] mt-0.5">
          {wine.origin} · {wine.volume}
        </p>
      </div>
    </div>
  );
}

function WineSection({ section }) {
  const [open, setOpen] = useState(false);

  const isHighlight = section.section === "Vino del Mes";
  const hasSubsections = !!section.subsections;

  return (
    <div
      className={`border rounded-sm overflow-hidden transition-colors duration-300 ${
        isHighlight
          ? "border-gold/40 bg-gold/5"
          : "border-border-subtle bg-bg-tertiary/30"
      }`}
    >
      {/* Header — clickable to toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-bg-tertiary/50 transition-colors duration-200"
      >
        <h3
          className={`font-heading text-lg ${
            isHighlight ? "text-gold" : "text-text-primary"
          }`}
        >
          {section.section}
        </h3>
        <ChevronDown
          size={18}
          className={`text-text-secondary shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Body */}
      <div
        className={`transition-all duration-400 overflow-hidden ${
          open ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-5">
          {hasSubsections
            ? section.subsections.map((sub) => (
                <div key={sub.name} className="mt-4 first:mt-0">
                  <p className="text-gold/80 text-xs uppercase tracking-widest mb-2">
                    {sub.name}
                  </p>
                  {sub.wines.map((wine, i) => (
                    <WineRow key={`${wine.name}-${i}`} wine={wine} />
                  ))}
                </div>
              ))
            : section.wines.map((wine, i) => (
                <WineRow key={`${wine.name}-${i}`} wine={wine} />
              ))}
        </div>
      </div>
    </div>
  );
}

export default function WineBar() {
  const { t } = useLanguage();

  return (
    <section id="winebar" className="py-24 px-6 bg-bg-secondary">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-14">
          <Wine className="mx-auto text-gold mb-4" size={32} />
          <p className="text-gold text-xs uppercase tracking-widest">
            {t("wine.eyebrow")}
          </p>
          <h2 className="mt-2 font-heading text-3xl md:text-4xl text-text-primary">
            {t("wine.title")}
          </h2>
          <p className="mt-4 text-text-secondary text-sm max-w-md mx-auto">
            {t("wine.subtitle")}
          </p>
        </div>

        {/* Accordion sections */}
        <div className="space-y-3">
          {wineBar.map((section) => (
            <WineSection key={section.section} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
}
