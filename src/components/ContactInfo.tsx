import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { company } from "../data/company";

export function ContactInfo() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="section-band--flush">
      <div className="container">
        <h2>{t("contact.title")}</h2>
        <p className="lead mt-4">{t("contact.subtitle")}</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="cut divide-y divide-rule lg:col-span-5">
            <div className="flex gap-4 p-5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-ink-muted">{t("contact.addressLabel")}</h3>
                <address className="mt-1 not-italic text-ink">
                  {company.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a
                  href={company.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  <span>{t("contact.openMap")}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex gap-4 p-5">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-ink-muted">{t("contact.phoneLabel")}</h3>
                <a
                  href={company.phoneHref}
                  className="mt-1 block text-lg font-semibold text-ink hover:text-accent num"
                >
                  {company.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-4 p-5">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-sm font-medium text-ink-muted">{t("contact.emailLabel")}</h3>
                <a
                  href={company.emailHref}
                  className="mt-1 block break-all font-semibold text-ink hover:text-accent"
                >
                  {company.email}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 p-5 sm:flex-row">
              <a href={company.phoneHref} className="key flex-1">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t("contact.callNow")}</span>
              </a>
              <a href={company.emailHref} className="key flex-1">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t("contact.sendEmail")}</span>
              </a>
            </div>
          </div>

          <div className="cut min-h-[340px] overflow-hidden lg:col-span-7">
            <iframe
              title={t("contact.mapTitle")}
              src={company.mapsEmbed}
              className="h-full min-h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
