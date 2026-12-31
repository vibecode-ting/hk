import { CalendarCheck, MessageSquareText, Phone } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { company } from "../data/company";
import { useInquiry } from "../context/InquiryContext";

/** Sticky quick-action bar, shown below the `lg` breakpoint only. */
export function MobileBar() {
  const { t } = useTranslation();
  const { openForm } = useInquiry();
  const item =
    "flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-semibold transition active:bg-ink-100 dark:active:bg-ink-800";

  return (
    <nav
      aria-label={t("mobileBar.label")}
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-ink-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-ink-800 dark:bg-ink-950/95 lg:hidden"
    >
      <a href={company.phoneHref} className={`${item} text-emerald-700 dark:text-emerald-400`}>
        <Phone className="h-5 w-5" aria-hidden />
        {t("mobileBar.call")}
      </a>
      <button type="button" onClick={() => openForm("service")} className={`${item} text-brand-700 dark:text-brand-300`}>
        <MessageSquareText className="h-5 w-5" aria-hidden />
        {t("mobileBar.inquiry")}
      </button>
      <button type="button" onClick={() => openForm("booking")} className={`${item} text-ink-700 dark:text-ink-200`}>
        <CalendarCheck className="h-5 w-5" aria-hidden />
        {t("mobileBar.book")}
      </button>
    </nav>
  );
}
