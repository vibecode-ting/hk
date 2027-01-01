import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { useInquiry } from "../context/InquiryContext";
import { SERVICE_FILTERS, services, type ServiceFilter } from "../data/services";
import type { TranslationKey } from "../i18n";
import { CodePipeline } from "./CodePipeline";

export function Services() {
  const { t } = useTranslation();
  const { requestService } = useInquiry();
  const [filter, setFilter] = useState<ServiceFilter>("all");

  const visible = services.filter((s) => filter === "all" || s.categories.includes(filter));

  return (
    <section id="services" className="section-band">
      <div className="container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h2>{t("services.title")}</h2>
            <p className="lead mt-4">{t("services.subtitle")}</p>
          </div>
        </div>

        <div
          role="group"
          aria-label={t("services.filtersLabel")}
          className="mt-8 flex flex-wrap gap-2"
        >
          {SERVICE_FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`choice-pill ${active ? "choice-pill--on" : ""}`}
              >
                {t(`services.filters.${f}` as TranslationKey)}
              </button>
            );
          })}
        </div>

        {/* Hairline-ruled index grid: inline icon beside title, no icon-coin tiles */}
        <ul
          className="mt-8 grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {visible.map((s) => {
            const Icon = s.icon;
            return (
              <li
                key={s.id}
                className="flex min-w-0 flex-col justify-between border-b border-r border-rule bg-paper p-6 transition-colors hover:bg-paper-2"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <h3 className="text-lg font-medium text-ink">
                      {t(`services.items.${s.id}.title` as TranslationKey)}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-ink-2">
                    {t(`services.items.${s.id}.description` as TranslationKey)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => requestService(s)}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-medium text-accent hover:underline"
                >
                  <span>{t("services.requestCta")}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>

        <CodePipeline />
      </div>
    </section>
  );
}
