import { useTranslation } from "../hooks/useTranslation";
import { FORM_SECTION_ID } from "../context/InquiryContext";
import { ContactForm } from "./ContactForm";

export function InquirySection() {
  const { t } = useTranslation();
  return (
    <section
      id={FORM_SECTION_ID}
      className="section-y border-t border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-900/40"
    >
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">{t("form.eyebrow")}</p>
          <h2 className="h2">{t("form.title")}</h2>
          <p className="lead">{t("form.subtitle")}</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
