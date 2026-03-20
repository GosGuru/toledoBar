import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

export default function Menu() {
  const { t } = useLanguage();
  const [active, setActive] = useState("tapas");

  const tabs = [
    { key: "tapas", label: t("menu.tabTapas") },
    { key: "postres", label: t("menu.tabPostres") },
  ];

  const items = t(`menuItems.${active}`) || [];

  return (
    <section id="menu" className="py-24 px-6">
      <div className="mx-auto max-w-5xl">
        {/* Decorative images */}
        <div className="mb-12 grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div className="aspect-[4/3] rounded-sm overflow-hidden">
            <img src="/tapas-1.jpg" alt="Tapas Toledo" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="aspect-[4/3] rounded-sm overflow-hidden">
            <img src="/tapas-2.jpg" alt="Tapas Toledo" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        {/* Header */}
        <p className="text-gold text-xs uppercase tracking-widest text-center">
          {t("menu.eyebrow")}
        </p>
        <h2 className="mt-2 font-heading text-3xl md:text-4xl text-text-primary text-center">
          {t("menu.title")}
        </h2>
        <p className="mt-3 text-text-secondary text-sm text-center">
          {t("menu.cover")} <span className="text-gold">$200</span>{" "}
          <span className="text-text-secondary/60">{t("menu.coverDetail")}</span>
        </p>

        {/* Tabs */}
        <div className="mt-10 flex items-center justify-center gap-6 md:gap-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`pb-2 text-sm md:text-base transition-all duration-300 border-b-2 ${
                active === tab.key
                  ? "text-gold border-gold"
                  : "text-text-secondary border-transparent hover:text-text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          key={active}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 animate-[fadeIn_0.4s_ease-out]"
        >
          {items.map((item) => (
            <div
              key={item.name}
              className="group border border-border-subtle rounded-sm p-5 bg-bg-tertiary/50 hover:border-gold/30 transition-colors duration-300"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-lg text-text-primary">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-text-secondary text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="text-gold font-semibold whitespace-nowrap">
                  ${item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
