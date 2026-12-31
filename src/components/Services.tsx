import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { useInquiry } from "../context/InquiryContext";
import { SERVICE_FILTERS, services, type ServiceFilter } from "../data/services";
import type { TranslationKey } from "../i18n";

export function Services() {
  const { t } = useTranslation();
  const { requestService } = useInquiry();
  const [filter, setFilter] = useState<ServiceFilter>("all");

  const visible = services.filter((s) => filter === "all" || s.categories.includes(filter));

  return (
    <section id="services" className="section-y">
      <div className="container-x">
        <p className="eyebrow">{t("services.eyebrow")}</p>
        <h2 className="h2">{t("services.title")}</h2>
        <p className="lead">{t("services.subtitle")}</p>

        <div role="group" aria-label={t("services.filtersLabel")} className="mt-8 flex flex-wrap gap-2">
          {SERVICE_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`pill ${filter === f ? "pill-on" : "pill-off"}`}
            >
              {t(`services.filters.${f}`)}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.id} className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-400 dark:hover:border-brand-500">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-950 dark:text-brand-300 dark:group-hover:bg-brand-500 dark:group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink-900 dark:text-white">
                  {t(`services.items.${s.id}.title` as TranslationKey)}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {t(`services.items.${s.id}.description` as TranslationKey)}
                </p>
                <button
                  type="button"
                  onClick={() => requestService(s)}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300"
                >
                  {t("services.requestCta")}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
