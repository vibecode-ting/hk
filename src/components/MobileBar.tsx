import { CalendarCheck, MessageSquareText, Phone } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { company } from "../data/company";
import { useInquiry } from "../context/InquiryContext";

/** Sticky quick-action bar, shown below the `lg` breakpoint only. */
export function MobileBar() {
  const { t } = useTranslation();
  const { openForm } = useInquiry();
  const item =
    "flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-medium transition-colors hover:bg-paper-2 active:bg-paper-3";

  return (
    <nav
      aria-label={t("mobileBar.label")}
      className="fixed inset-x-0 bottom-0 z-[var(--z-sticky-nav)] flex divide-x divide-rule border-t border-rule bg-paper pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <a href={company.phoneHref} className={`${item} text-accent`}>
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span>{t("mobileBar.call")}</span>
      </a>
      <button type="button" onClick={() => openForm("service")} className={`${item} text-ink`}>
        <MessageSquareText className="h-5 w-5" aria-hidden="true" />
        <span>{t("mobileBar.inquiry")}</span>
      </button>
      <button type="button" onClick={() => openForm("booking")} className={`${item} text-ink`}>
        <CalendarCheck className="h-5 w-5" aria-hidden="true" />
        <span>{t("mobileBar.book")}</span>
      </button>
    </nav>
  );
}
