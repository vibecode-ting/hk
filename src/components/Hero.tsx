import {
  ArrowRight,
  CalendarCheck,
  Cpu,
  Headset,
  Code2,
  Network,
  PhoneCall,
  Truck,
  Briefcase,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { useInquiry, scrollToId } from "../context/InquiryContext";
import type { TranslationKey } from "../i18n";

const highlights: { icon: LucideIcon; key: TranslationKey }[] = [
  { icon: Headset, key: "hero.highlights.onsiteRemote" },
  { icon: Truck, key: "hero.highlights.doorToDoor" },
  { icon: Briefcase, key: "hero.highlights.b2b" },
  { icon: GraduationCap, key: "hero.highlights.softwareTraining" },
];

const pillars: { id: "hardware" | "infrastructure" | "telecom" | "software" | "field"; icon: LucideIcon }[] = [
  { id: "hardware", icon: Cpu },
  { id: "infrastructure", icon: Network },
  { id: "telecom", icon: PhoneCall },
  { id: "software", icon: Code2 },
  { id: "field", icon: Headset },
];

export function Hero() {
  const { t } = useTranslation();
  const { openForm } = useInquiry();

  return (
    <section id="top" className="relative overflow-hidden">
      {/* background accents */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 hidden h-[420px] w-[620px] text-brand-500/25 dark:text-brand-400/20 lg:block"
        viewBox="0 0 620 420"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M0 60h180l40 40h160l40-40h200" />
        <path d="M60 200h120l30 30h140l30-30h240" />
        <path d="M0 330h250l40-40h140l40 40h150" />
        <path d="M220 100v100M380 100v130M290 290v-60" />
        {[[180, 60], [380, 100], [210, 230], [350, 230], [290, 290], [430, 290], [560, 60]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="currentColor" />
        ))}
      </svg>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl dark:bg-brand-500/15"
      />

      <div className="container-x relative grid items-center gap-12 pb-14 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:pt-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600 dark:border-ink-700 dark:bg-ink-900/80 dark:text-ink-300">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            {t("hero.eyebrow")}
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            {t("hero.title")}
          </h1>
          <p className="mt-5 max-w-xl text-base text-ink-600 dark:text-ink-300 sm:text-lg">{t("hero.subtitle")}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn-primary" onClick={() => openForm("service")}>
              {t("hero.ctaQuote")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" className="btn-secondary" onClick={() => openForm("booking")}>
              <CalendarCheck className="h-4 w-4" aria-hidden />
              {t("hero.ctaBook")}
            </button>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {highlights.map(({ icon: Icon, key }) => (
              <li
                key={key}
                className="flex items-start gap-2.5 rounded-xl border border-ink-200 bg-white/80 p-3 text-sm font-medium text-ink-800 dark:border-ink-800 dark:bg-ink-900/70 dark:text-ink-100"
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden />
                <span className="leading-snug">{t(key)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Coverage panel */}
        <div className="card relative overflow-hidden p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
              {t("hero.panelTitle")}
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              {t("hero.panelStatus")}
            </span>
          </div>
          <ul className="mt-4 divide-y divide-ink-100 dark:divide-ink-800">
            {pillars.map(({ id, icon: Icon }) => (
              <li key={id} className="flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink-900 dark:text-white">
                    {t(`hero.pillars.${id}`)}
                  </span>
                  <span className="block truncate text-xs text-ink-500 dark:text-ink-400">
                    {t(`hero.pillarsDesc.${id}`)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => scrollToId("services")}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300"
          >
            {t("nav.services")} <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
