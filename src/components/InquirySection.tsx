import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { FORM_SECTION_ID } from "../context/InquiryContext";
import { company } from "../data/company";
import { ContactForm } from "./ContactForm";

export function InquirySection() {
  const { t } = useTranslation();

  return (
    <section id={FORM_SECTION_ID} className="section-band--tinted">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5">
            <h2>{t("form.title")}</h2>
            <p className="lead mt-4">{t("form.subtitle")}</p>

            <dl className="mt-8 divide-y divide-rule border-y border-rule text-sm">
              <div className="flex items-start gap-3 py-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-ink-muted">{t("contact.phoneLabel")}</dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    <a href={company.phoneHref} className="hover:underline">
                      {company.phone}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 py-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs text-ink-muted">{t("contact.emailLabel")}</dt>
                  <dd className="mt-0.5 break-all font-medium text-ink">
                    <a href={company.emailHref} className="hover:underline">
                      {company.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 py-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-ink-muted">{t("contact.addressLabel")}</dt>
                  <dd className="mt-0.5 text-ink-2">{company.addressOneLine}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
