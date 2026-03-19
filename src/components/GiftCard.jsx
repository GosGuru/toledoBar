import { useState } from "react";
import { Gift, CheckCircle } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const amounts = ["$500", "$1.000", "$2.000"];

const inputClass =
  "w-full bg-bg-tertiary border border-border-subtle rounded-sm px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-gold focus:outline-none transition-colors duration-300";

export default function GiftCard() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    monto: "",
    montoCustom: "",
  });

  const customLabel = t("gift.custom");

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-2xl text-center">
        <Gift className="mx-auto text-gold mb-4" size={36} />
        <p className="text-gold text-xs uppercase tracking-widest">
          {t("gift.eyebrow")}
        </p>
        <h2 className="mt-2 font-heading text-3xl md:text-4xl text-text-primary">
          {t("gift.title")}
        </h2>
        <p className="mt-4 text-text-secondary max-w-lg mx-auto">
          {t("gift.subtitle")}
        </p>

        {submitted ? (
          <div className="mt-12 space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <CheckCircle className="mx-auto text-gold" size={48} />
            <p className="font-heading text-xl text-text-primary">
              {t("gift.successTitle")}
            </p>
            <p className="text-text-secondary text-sm">
              {t("gift.successText")}
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-12 space-y-5 text-left"
          >
            <input
              type="text"
              placeholder={t("gift.name")}
              required
              value={form.nombre}
              onChange={update("nombre")}
              className={inputClass}
            />
            <input
              type="email"
              placeholder={t("gift.email")}
              required
              value={form.email}
              onChange={update("email")}
              className={inputClass}
            />
            <select
              required
              value={form.monto}
              onChange={update("monto")}
              className={`${inputClass} ${
                !form.monto ? "text-text-secondary/50" : ""
              }`}
            >
              <option value="" disabled>
                {t("gift.selectAmount")}
              </option>
              {amounts.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
              <option value={customLabel}>{customLabel}</option>
            </select>
            {form.monto === customLabel && (
              <input
                type="number"
                placeholder={t("gift.customPlaceholder")}
                required
                min="100"
                value={form.montoCustom}
                onChange={update("montoCustom")}
                className={inputClass}
              />
            )}
            <button
              type="submit"
              className="w-full bg-gold text-bg-primary font-medium py-3 rounded-sm hover:bg-gold-hover transition-colors duration-300"
            >
              {t("gift.submit")}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
