import { useTranslation } from "../hooks/useTranslation";

export function Logo({ className = "" }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="relative grid h-9 w-9 place-items-center rounded-lg bg-brand-600 font-mono text-[13px] font-bold tracking-tight text-white dark:bg-brand-500"
      >
        HK
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-ink-950" />
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-bold tracking-tight text-ink-900 dark:text-white">
          {t("brand.name")}
        </span>
        <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
          {t("brand.badge")}
        </span>
      </span>
    </span>
  );
}
