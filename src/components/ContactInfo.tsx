import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { company } from "../data/company";

export function ContactInfo() {
  const { t } = useTranslation();
  return (
    <section id="contact" className="section-y border-t border-ink-200 dark:border-ink-800">
      <div className="container-x">
        <p className="eyebrow">{t("contact.eyebrow")}</p>
        <h2 className="h2">{t("contact.title")}</h2>
        <p className="lead">{t("contact.subtitle")}</p>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.3fr]">
          <div className="card divide-y divide-ink-100 p-2 dark:divide-ink-800">
            <div className="flex gap-4 p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t("contact.addressLabel")}
                </h3>
                <address className="mt-1 not-italic text-ink-900 dark:text-white">
                  {company.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a
                  href={company.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300"
                >
                  {t("contact.openMap")} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>
            <div className="flex gap-4 p-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t("contact.phoneLabel")}
                </h3>
                <a href={company.phoneHref} className="mt-1 block text-lg font-semibold text-ink-900 hover:text-brand-700 dark:text-white dark:hover:text-brand-300">
                  {company.phone}
                </a>
              </div>
            </div>
            <div className="flex gap-4 p-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden />
              <div className="min-w-0">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t("contact.emailLabel")}
                </h3>
                <a href={company.emailHref} className="mt-1 block break-all font-semibold text-ink-900 hover:text-brand-700 dark:text-white dark:hover:text-brand-300">
                  {company.email}
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-2 p-4 sm:flex-row">
              <a href={company.phoneHref} className="btn-primary flex-1">
                <Phone className="h-4 w-4" aria-hidden />
                {t("contact.callNow")}
              </a>
              <a href={company.emailHref} className="btn-secondary flex-1">
                <Mail className="h-4 w-4" aria-hidden />
                {t("contact.sendEmail")}
              </a>
            </div>
          </div>

          <div className="card min-h-[320px] overflow-hidden">
            <iframe
              title={t("contact.mapTitle")}
              src={company.mapsEmbed}
              className="h-full min-h-[320px] w-full border-0 dark:[filter:invert(90%)_hue-rotate(180deg)_contrast(0.9)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
