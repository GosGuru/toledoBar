import { useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(t("footer.quoteDefault"));
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <footer className="border-t border-border-subtle">
      {/* Main footer grid */}
      <div className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-10">
        {/* Col 1 — Contacto */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-gold mb-4">
            {t("footer.contact")}
          </h3>
          <a
            href="mailto:toledobardetapas@gmail.com"
            className="text-text-secondary text-sm hover:text-gold transition-colors duration-300"
          >
            toledobardetapas@gmail.com
          </a>
        </div>

        {/* Col 2 — Cotización form */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-gold mb-4">
            {t("footer.quoteTitle")}
          </h3>

          {sent ? (
            <p className="text-text-secondary text-sm">
              {t("footer.thankYou")}
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={2}
                className="w-full bg-bg-tertiary border border-border-subtle rounded-sm px-4 py-2.5 text-text-primary text-sm placeholder:text-text-secondary/50 focus:border-gold focus:outline-none transition-colors duration-300 resize-none"
              />
              <div className="flex gap-3">
                <input
                  type="email"
                  required
                  placeholder={t("footer.yourEmail")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-bg-tertiary border border-border-subtle rounded-sm px-4 py-2.5 text-text-primary text-sm placeholder:text-text-secondary/50 focus:border-gold focus:outline-none transition-colors duration-300"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-gold text-bg-primary text-sm font-medium px-5 py-2.5 rounded-sm hover:bg-gold-hover transition-colors duration-300"
                >
                  {t("footer.send")}
                  <Send size={14} />
                </button>
              </div>
            </form>
          )}

          <p className="mt-4 text-xs uppercase tracking-widest text-text-secondary/60">
            {t("footer.quoteLabel")}
          </p>
        </div>

        {/* Col 3 — Dirección */}
        <div className="md:text-right">
          <h3 className="text-xs uppercase tracking-widest text-gold mb-4">
            {t("footer.location")}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            Pablo de María 1018,
            <br />
            Montevideo, Uruguay
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border-subtle py-6 px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-heading text-xl text-gold tracking-wide"
          >
            Toledo
          </a>
          <p className="text-text-secondary/60 text-xs">
            © 2025 Toledo Bar de Tapas · Diseño web por Maxi
          </p>
        </div>
      </div>
    </footer>
  );
}
