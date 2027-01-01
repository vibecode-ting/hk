import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { useTheme } from "../context/ThemeContext";
import { scrollToId, useInquiry } from "../context/InquiryContext";
import { LOCALES } from "../i18n";
import { Logo } from "./Logo";

export function Navbar() {
  const { t, locale, setLocale } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { openForm } = useInquiry();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links: { label: string; id: string; action?: () => void }[] = [
    { label: t("nav.services"), id: "services" },
    { label: t("nav.engagement"), id: "engagement" },
    { label: t("nav.team"), id: "team" },
    { label: t("nav.contact"), id: "contact" },
  ];

  const go = (e: React.MouseEvent, l: (typeof links)[number]) => {
    e.preventDefault();
    setOpen(false);
    if (l.action) l.action();
    else scrollToId(l.id);
  };

  const dark = theme === "dark";

  return (
    <header className="site-header">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded-[6px] focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink"
      >
        {t("nav.skipToContent")}
      </a>

      <div className="container flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={t("nav.home")}
          className="no-underline"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Logo />
        </a>

        <nav aria-label={t("nav.mainNav")} className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l)} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div role="group" aria-label={t("nav.language")} className="tray">
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className="tray-btn"
              >
                {l === "mm" ? "မြန်မာ" : "EN"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? t("nav.switchToLight") : t("nav.switchToDark")}
            title={t("nav.toggleTheme")}
            className="key key--compact !px-0 w-11"
          >
            {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="key key--compact !px-0 w-11 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t("nav.mainNav")} className="border-t border-rule bg-paper lg:hidden">
          <div className="container flex flex-col gap-1 py-3">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => go(e, l)}
                className="nav-link py-2 text-base"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openForm("booking");
              }}
              className="key key--primary mt-2 w-full"
            >
              {t("nav.bookConsulting")}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
