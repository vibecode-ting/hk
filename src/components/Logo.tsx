import { useTranslation } from "../hooks/useTranslation";

export function Logo({ className = "" }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] border border-accent-deep bg-accent font-mono text-sm font-medium text-accent-ink"
      >
        HK
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block font-display text-base font-semibold text-ink">
          {t("brand.name")}
        </span>
        <span className="block text-xs text-ink-muted">
          {t("brand.tagline")}
        </span>
      </span>
    </span>
  );
}
