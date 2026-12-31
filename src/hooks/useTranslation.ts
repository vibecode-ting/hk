import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

/** `const { t, locale, setLocale } = useTranslation();` */
export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useTranslation must be used inside <LanguageProvider>");
  return ctx;
}
