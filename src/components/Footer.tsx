import { ArrowUp } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { company } from "../data/company";
import { scrollToId, useInquiry } from "../context/InquiryContext";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useTranslation();
  const { openForm } = useInquiry();

  const links = [
    { label: t("nav.services"), onClick: () => scrollToId("services"), href: "#services" },
    { label: t("nav.engagement"), onClick: () => scrollToId("engagement"), href: "#engagement" },
    { label: t("nav.team"), onClick: () => scrollToId("team"), href: "#team" },
    { label: t("nav.bookDemo"), onClick: () => openForm("booking"), href: "#inquiry" },
    { label: t("nav.contact"), onClick: () => scrollToId("contact"), href: "#contact" },
  ];

  return (
    <footer className="border-t border-ink-200 bg-ink-50 pb-24 dark:border-ink-800 dark:bg-ink-900/40 lg:pb-0">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-600 dark:text-ink-300">{t("footer.about")}</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
            {t("footer.quickLinks")}
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href + l.label}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    l.onClick();
                  }}
                  className="text-ink-700 hover:text-brand-700 dark:text-ink-200 dark:hover:text-brand-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
            {t("footer.contactTitle")}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-700 dark:text-ink-200">
            <li>{company.addressOneLine}</li>
            <li>
              <a href={company.phoneHref} className="hover:text-brand-700 dark:hover:text-brand-300">
                {company.phone}
              </a>
            </li>
            <li>
              <a href={company.emailHref} className="break-all hover:text-brand-700 dark:hover:text-brand-300">
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-200 dark:border-ink-800">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-ink-500 dark:text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>
              © {new Date().getFullYear()} {company.name} ({company.badge}). {t("footer.rights")}
            </p>
            <p className="mt-1 max-w-xl">{t("footer.note")}</p>
          </div>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-ink-700 hover:text-brand-700 dark:text-ink-200 dark:hover:text-brand-300"
          >
            <ArrowUp className="h-4 w-4" aria-hidden /> {t("footer.backToTop")}
          </a>
        </div>
      </div>
    </footer>
  );
}
