import { Briefcase, Compass, Timer, Truck, type LucideIcon } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import type { TranslationKey } from "../i18n";

const modes: { id: "door" | "sla" | "turnkey" | "consult"; icon: LucideIcon }[] = [
  { id: "door", icon: Truck },
  { id: "sla", icon: Timer },
  { id: "turnkey", icon: Briefcase },
  { id: "consult", icon: Compass },
];

export function Engagement() {
  const { t } = useTranslation();
  return (
    <section
      id="engagement"
      className="border-y border-ink-200 bg-ink-50 section-y dark:border-ink-800 dark:bg-ink-900/40"
    >
      <div className="container-x">
        <p className="eyebrow">{t("engagement.eyebrow")}</p>
        <h2 className="h2">{t("engagement.title")}</h2>
        <p className="lead">{t("engagement.subtitle")}</p>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modes.map(({ id, icon: Icon }, i) => (
            <li key={id} className="card relative p-5">
              <span className="absolute right-4 top-4 font-mono text-xs font-semibold text-ink-300 dark:text-ink-600">
                0{i + 1}
              </span>
              <Icon className="h-6 w-6 text-brand-600 dark:text-brand-400" aria-hidden />
              <h3 className="mt-4 font-semibold text-ink-900 dark:text-white">
                {t(`engagement.items.${id}.title` as TranslationKey)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                {t(`engagement.items.${id}.description` as TranslationKey)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
