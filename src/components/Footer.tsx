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
    <footer className="border-t border-rule bg-paper-2 pb-20 lg:pb-0">
      <div className="container py-12">
        <div className="flex flex-col gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Logo />
            <p className="mt-4 max-w-md text-sm text-ink-2">{t("footer.about")}</p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    l.onClick();
                  }}
                  className="inline-flex min-h-[44px] items-center hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {company.name} ({company.badge}). {t("footer.rights")}
            </p>
            <p>{company.addressOneLine}</p>
            <p>{t("footer.note")}</p>
          </div>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-sm font-medium text-ink hover:text-accent sm:self-center"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>{t("footer.backToTop")}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
