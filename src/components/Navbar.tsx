import { useEffect, useState } from "react";
import { CalendarCheck, Menu, Moon, Sun, X } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links: { label: string; id: string; action?: () => void }[] = [
    { label: t("nav.services"), id: "services" },
    { label: t("nav.engagement"), id: "engagement" },
    { label: t("nav.team"), id: "team" },
    { label: t("nav.bookDemo"), id: "inquiry", action: () => openForm("booking") },
    { label: t("nav.contact"), id: "contact" },
  ];

  const go = (e: React.MouseEvent, l: (typeof links)[number]) => {
    e.preventDefault();
    setOpen(false);
    if (l.action) l.action();
    else scrollToId(l.id);
  };

  const bookConsulting = () => {
    setOpen(false);
    openForm("booking");
  };

  const dark = theme === "dark";

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
        scrolled || open
          ? "border-ink-200 bg-white/90 dark:border-ink-800 dark:bg-ink-950/90"
          : "border-transparent bg-white/70 dark:bg-ink-950/60"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded-lg focus:bg-brand-600 focus:px-3 focus:py-2 focus:text-white"
      >
        {t("nav.skipToContent")}
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <a
          href="#top"
          aria-label={t("nav.home")}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Logo />
        </a>

        <nav aria-label={t("nav.mainNav")} className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.id + l.label}
              href={`#${l.id}`}
              onClick={(e) => go(e, l)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-600 transition hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-ink-800 dark:hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* EN | MM toggle */}
          <div
            role="group"
            aria-label={t("nav.language")}
            className="flex items-center rounded-lg border border-ink-300 p-0.5 text-xs font-semibold dark:border-ink-700"
          >
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={`rounded-md px-2.5 py-1.5 font-mono uppercase transition ${
                  locale === l
                    ? "bg-brand-600 text-white dark:bg-brand-500"
                    : "text-ink-600 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? t("nav.switchToLight") : t("nav.switchToDark")}
            title={t("nav.toggleTheme")}
            className="grid h-9 w-9 place-items-center rounded-lg border border-ink-300 text-ink-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-ink-700 dark:text-ink-200 dark:hover:text-brand-300"
          >
            {dark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
          </button>

          <button type="button" onClick={bookConsulting} className="btn-primary hidden !px-4 !py-2 sm:inline-flex">
            <CalendarCheck className="h-4 w-4" aria-hidden />
            {t("nav.bookConsulting")}
          </button>

          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg border border-ink-300 text-ink-700 dark:border-ink-700 dark:text-ink-200 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t("nav.mainNav")} className="border-t border-ink-200 dark:border-ink-800 lg:hidden">
          <div className="container-x flex flex-col gap-1 py-3">
            {links.map((l) => (
              <a
                key={l.id + l.label}
                href={`#${l.id}`}
                onClick={(e) => go(e, l)}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink-700 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800"
              >
                {l.label}
              </a>
            ))}
            <button type="button" onClick={bookConsulting} className="btn-primary mt-2 sm:hidden">
              <CalendarCheck className="h-4 w-4" aria-hidden />
              {t("nav.bookConsulting")}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
