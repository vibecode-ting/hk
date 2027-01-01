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
    <section id="engagement" className="section-band--tinted">
      <div className="container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <h2>{t("engagement.title")}</h2>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <p className="lead">{t("engagement.subtitle")}</p>
          </div>
        </div>

        <ol className="mt-10 divide-y divide-rule border-y border-rule">
          {modes.map(({ id, icon: Icon }, i) => (
            <li
              key={id}
              className="grid items-baseline gap-4 py-6 sm:grid-cols-[4rem_minmax(0,1fr)] lg:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)] lg:gap-8"
            >
              <span className="font-mono text-sm font-medium text-accent num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="flex items-center gap-2.5 font-medium text-ink">
                <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span>{t(`engagement.items.${id}.title` as TranslationKey)}</span>
              </h3>
              <p className="text-base text-ink-2 sm:col-start-2 lg:col-start-auto">
                {t(`engagement.items.${id}.description` as TranslationKey)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
