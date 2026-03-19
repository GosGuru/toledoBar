import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const inputClass =
  "w-full bg-bg-tertiary border border-border-subtle rounded-sm px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-gold focus:outline-none transition-colors duration-300";

export default function Events() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    tipo: "",
    personas: "",
    mensaje: "",
  });

  const eventTypes = t("events.types");

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="eventos" className="py-24 px-6 bg-bg-secondary">
      <div className="mx-auto max-w-2xl">
        <p className="text-gold text-xs uppercase tracking-widest text-center">
          {t("events.eyebrow")}
        </p>
        <h2 className="mt-2 font-heading text-3xl md:text-4xl text-text-primary text-center">
          {t("events.title")}
        </h2>
        <p className="mt-4 text-text-secondary text-center max-w-lg mx-auto">
          {t("events.subtitle")}
        </p>

        {submitted ? (
          <div className="mt-12 text-center space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <CheckCircle className="mx-auto text-gold" size={48} />
            <p className="font-heading text-xl text-text-primary">
              {t("events.successTitle")}
            </p>
            <p className="text-text-secondary text-sm">
              {t("events.successText")}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12 space-y-5">
            <input
              type="text"
              placeholder={t("events.name")}
              required
              value={form.nombre}
              onChange={update("nombre")}
              className={inputClass}
            />
            <input
              type="email"
              placeholder={t("events.email")}
              required
              value={form.email}
              onChange={update("email")}
              className={inputClass}
            />
            <select
              required
              value={form.tipo}
              onChange={update("tipo")}
              className={`${inputClass} ${
                !form.tipo ? "text-text-secondary/50" : ""
              }`}
            >
              <option value="" disabled>
                {t("events.selectType")}
              </option>
              {eventTypes.map((tp) => (
                <option key={tp} value={tp}>
                  {tp}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder={t("events.guests")}
              required
              min="1"
              value={form.personas}
              onChange={update("personas")}
              className={inputClass}
            />
            <textarea
              rows={4}
              placeholder={t("events.message")}
              value={form.mensaje}
              onChange={update("mensaje")}
              className={`${inputClass} resize-none`}
            />
            <button
              type="submit"
              className="w-full bg-gold text-bg-primary font-medium py-3 rounded-sm hover:bg-gold-hover transition-colors duration-300"
            >
              {t("events.submit")}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
