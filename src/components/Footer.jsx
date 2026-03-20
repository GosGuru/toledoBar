import { useState } from "react";
import { Send, MapPin, Mail, Instagram, MessageCircle } from "lucide-react";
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
    <footer className="bg-[#2B2B2B] text-white">
      {/* Upper section — 3 columns */}
      <div className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
        {/* Col 1 — Contacto */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-5 font-medium">
            {t("footer.contact")}
          </h3>
          <div className="space-y-3">
            <a
              href="mailto:toledobardetapas@gmail.com"
              className="flex items-center gap-3 text-white/70 text-sm hover:text-white transition-colors duration-300"
            >
              <Mail size={16} className="shrink-0 text-white/40" />
              toledobardetapas@gmail.com
            </a>
            <a
              href="https://www.instagram.com/toledobardetapas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white/70 text-sm hover:text-white transition-colors duration-300"
            >
              <Instagram size={16} className="shrink-0 text-white/40" />
              @toledobardetapas
            </a>
            <a
              href="https://wa.me/59894867371"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white/70 text-sm hover:text-white transition-colors duration-300"
            >
              <MessageCircle size={16} className="shrink-0 text-white/40" />
              094 867 371
            </a>
          </div>
        </div>

        {/* Col 2 — Cotización form */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-5 font-medium">
            {t("footer.quoteTitle")}
          </h3>

          {sent ? (
            <p className="text-white/70 text-sm">
              {t("footer.thankYou")}
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={2}
                className="w-full bg-white/5 border border-white/10 rounded px-4 py-2.5 text-white text-sm placeholder:text-white/30 focus:border-white/30 focus:outline-none transition-colors duration-300 resize-none"
              />
              <div className="flex gap-3">
                <input
                  type="email"
                  required
                  placeholder={t("footer.yourEmail")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded px-4 py-2.5 text-white text-sm placeholder:text-white/30 focus:border-white/30 focus:outline-none transition-colors duration-300"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#476648] text-white text-sm font-medium px-5 py-2.5 rounded hover:bg-[#3A553B] transition-colors duration-300"
                >
                  {t("footer.send")}
                  <Send size={14} />
                </button>
              </div>
            </form>
          )}

          <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-white/30">
            {t("footer.quoteLabel")}
          </p>
        </div>

        {/* Col 3 — Ubicación */}
        <div className="md:text-right">
          <h3 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-5 font-medium">
            {t("footer.location")}
          </h3>
          <div className="flex items-start gap-3 md:justify-end">
            <MapPin size={16} className="shrink-0 mt-0.5 text-white/40" />
            <p className="text-white/70 text-sm leading-relaxed">
              Pablo de María 1018,
              <br />
              Montevideo, Uruguay
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-heading text-lg text-white/80 tracking-wide hover:text-white transition-colors duration-300"
          >
            Toledo
          </a>
          <p className="text-white/30 text-xs">
            © 2025 Toledo Bar de Tapas · Diseño web por Maxi
          </p>
        </div>
      </div>
    </footer>
  );
}
