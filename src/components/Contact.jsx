import { MapPin, Clock, Phone, Mail, Instagram, MessageCircle } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  const schedule = t("contact.schedule");

  const info = [
    {
      icon: MapPin,
      label: t("contact.address"),
      value: "Pablo de María 1018, Montevideo",
    },
    {
      icon: Clock,
      label: t("contact.hours"),
      value: (
        <>
          {schedule.map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </>
      ),
    },
    {
      icon: Phone,
      label: t("contact.phone"),
      value: "094 867 371",
      href: "tel:+59894867371",
    },
    {
      icon: Mail,
      label: t("contact.emailLabel"),
      value: "toledobardetapas@gmail.com",
      href: "mailto:toledobardetapas@gmail.com",
    },
  ];

  return (
    <section id="contacto" className="py-24 px-6 bg-bg-secondary">
      <div className="mx-auto max-w-4xl">
        {/* Ambient image */}
        <div className="mb-14 aspect-[21/9] rounded-sm overflow-hidden max-w-3xl mx-auto">
          <img src="/ambiente-2.webp" alt="Toledo ambiente" className="w-full h-full object-cover" loading="lazy" />
        </div>

        <p className="text-gold text-xs uppercase tracking-widest text-center">
          {t("contact.eyebrow")}
        </p>
        <h2 className="mt-2 font-heading text-3xl md:text-4xl text-text-primary text-center">
          {t("contact.title")}
        </h2>

        {/* Info grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {info.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="flex items-start gap-4">
                <Icon className="text-gold shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <div className="text-text-primary text-sm leading-relaxed">
                    {item.value}
                  </div>
                </div>
              </div>
            );

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                className="hover:opacity-80 transition-opacity"
              >
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>

        {/* Social links */}
        <div className="mt-14 flex items-center justify-center gap-6">
          <a
            href="https://www.instagram.com/toledobardetapas"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-secondary hover:text-gold transition-colors duration-300"
          >
            <Instagram size={20} />
            <span className="text-sm">Instagram</span>
          </a>
          <a
            href="https://wa.me/59894867371"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-text-secondary hover:text-gold transition-colors duration-300"
          >
            <MessageCircle size={20} />
            <span className="text-sm">WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
