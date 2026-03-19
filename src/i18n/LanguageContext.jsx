import { createContext, useContext, useState, useCallback } from "react";
import translations from "./translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("toledo-lang") || "es";
    } catch {
      return "es";
    }
  });

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "es" ? "en" : "es";
      try {
        localStorage.setItem("toledo-lang", next);
      } catch {}
      return next;
    });
  }, []);

  const t = useCallback(
    (path) => {
      const keys = path.split(".");
      let value = translations[lang];
      for (const key of keys) {
        if (value == null) return path;
        value = value[key];
      }
      return value ?? path;
    },
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
