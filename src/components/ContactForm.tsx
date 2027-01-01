import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  CalendarCheck,
  CheckCircle2,
  ClipboardCopy,
  Loader2,
  Mail,
  Phone,
  Send,
  X,
} from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { useInquiry } from "../context/InquiryContext";
import { company } from "../data/company";
import { services } from "../data/services";
import {
  CONSULT_TYPE_IDS,
  FORMAT_IDS,
  MODE_IDS,
  SLOT_IDS,
  TOPIC_IDS,
  consultTypeKey,
  formatKey,
  modeKey,
  slotKey,
  topicKey,
  type ConsultTypeId,
  type FormTab,
  type FormatId,
  type ModeId,
  type SlotId,
  type TopicId,
} from "../data/formOptions";
import { tEn, type TranslationKey } from "../i18n";
import { isEmail, isMyanmarMobile, todayISO } from "../lib/validation";
import { payloadToText, submitInquiry, type SubmissionPayload } from "../lib/submit";
import { PillGroup } from "./PillGroup";

interface Values {
  name: string;
  phone: string;
  email: string;
  company: string;
  location: string;
  message: string;
  consultType: ConsultTypeId | "";
  date: string;
  slot: SlotId | "";
  format: FormatId | "";
  website_url: string; // honeypot
}

const emptyValues: Values = {
  name: "",
  phone: "",
  email: "",
  company: "",
  location: "",
  message: "",
  consultType: "",
  date: "",
  slot: "",
  format: "",
  website_url: "",
};

type ErrorKey = "name" | "phone" | "email" | "topics" | "mode" | "message" | "consultType" | "date" | "slot" | "format";
type Errors = Partial<Record<ErrorKey, TranslationKey>>;

interface Snapshot {
  values: Values;
  tab: FormTab;
  topics: TopicId[];
  mode: ModeId;
  serviceId: string | null;
}

type Phase = { kind: "editing" } | { kind: "sent"; snap: Snapshot } | { kind: "fallback"; snap: Snapshot; failed: boolean };

function validate(v: Values, tab: FormTab, topics: TopicId[], mode: ModeId | ""): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "form.errors.name";
  if (!v.phone.trim()) e.phone = "form.errors.phoneRequired";
  else if (!isMyanmarMobile(v.phone)) e.phone = "form.errors.phoneInvalid";
  if (v.email.trim() && !isEmail(v.email.trim())) e.email = "form.errors.emailInvalid";
  if (topics.length === 0) e.topics = "form.errors.topics";
  if (!mode) e.mode = "form.errors.mode";
  if (!v.message.trim()) e.message = "form.errors.message";
  if (tab === "booking") {
    if (!v.consultType) e.consultType = "form.errors.consultType";
    if (!v.date || v.date < todayISO()) e.date = "form.errors.date";
    if (!v.slot) e.slot = "form.errors.slot";
    if (!v.format) e.format = "form.errors.format";
  }
  return e;
}

function buildPayload(s: Snapshot, lang: string): SubmissionPayload {
  const v = s.values;
  const svc = services.find((x) => x.id === s.serviceId);
  const base: SubmissionPayload = {
    type: s.tab,
    name: v.name.trim(),
    phone: v.phone.trim(),
    email: v.email.trim(),
    company: v.company.trim(),
    location: v.location.trim(),
    topics: s.topics.map((t) => tEn(topicKey(t))),
    deliveryMode: tEn(modeKey(s.mode)),
    service: svc ? tEn(`services.items.${svc.id}.title` as TranslationKey) : undefined,
    message: v.message.trim(),
    website_url: v.website_url,
    lang,
  };
  if (s.tab === "booking" && v.consultType && v.slot && v.format) {
    base.consultationType = tEn(consultTypeKey(v.consultType));
    base.preferredDate = v.date;
    base.timeSlot = tEn(slotKey(v.slot));
    base.meetingFormat = tEn(formatKey(v.format));
  }
  return base;
}

export function ContactForm() {
  const { t, locale } = useTranslation();
  const { tab, setTab, topics, setTopics, mode, setMode, serviceId, clearService } = useInquiry();

  const [values, setValues] = useState<Values>(emptyValues);
  const [touched, setTouched] = useState<Partial<Record<ErrorKey, boolean>>>({});
  const [attempts, setAttempts] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [phase, setPhase] = useState<Phase>({ kind: "editing" });
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const today = useMemo(todayISO, []);
  const errors = validate(values, tab, topics, mode);
  const show = (k: ErrorKey) => (attempts > 0 || touched[k] ? errors[k] : undefined);

  const set = <K extends keyof Values>(k: K, v: Values[K]) => setValues((s) => ({ ...s, [k]: v }));
  const touch = (k: ErrorKey) => () => setTouched((s) => ({ ...s, [k]: true }));

  useEffect(() => {
    if (attempts === 0) return;
    const el = formRef.current?.querySelector<HTMLElement>('[data-invalid="true"]');
    el?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempts]);

  useEffect(() => {
    if (phase.kind !== "editing") resultRef.current?.focus();
  }, [phase.kind]);

  const service = services.find((s) => s.id === serviceId);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;

    if (Object.keys(errors).length > 0) {
      setAttempts((n) => n + 1);
      return;
    }
    const snap: Snapshot = { values, tab, topics, mode: mode as ModeId, serviceId };

    if (values.website_url.trim() !== "") {
      setPhase({ kind: "sent", snap });
      return;
    }

    setSubmitting(true);
    const result = await submitInquiry(buildPayload(snap, locale));
    setSubmitting(false);

    if (result.status === "sent") setPhase({ kind: "sent", snap });
    else setPhase({ kind: "fallback", snap, failed: result.status === "failed" });
  }

  function reset() {
    setValues(emptyValues);
    setTouched({});
    setAttempts(0);
    setTopics([]);
    setMode("");
    clearService();
    setCopied(false);
    setPhase({ kind: "editing" });
  }

  const inputCls = (k: ErrorKey) => `field-input ${show(k) ? "field-input--error" : ""}`;
  const errorProps = (k: ErrorKey) =>
    show(k) ? { "aria-invalid": true as const, "data-invalid": "true", "aria-describedby": `err-${k}` } : {};
  const ErrorMsg = ({ k }: { k: ErrorKey }) => {
    const msg = show(k);
    return (
      <p id={`err-${k}`} role={msg ? "alert" : undefined} className="field-helper">
        {msg ? t(msg) : ""}
      </p>
    );
  };

  const tabs: { id: FormTab; label: string; icon: typeof Send }[] = [
    { id: "service", label: t("form.tabs.service"), icon: Send },
    { id: "booking", label: t("form.tabs.booking"), icon: CalendarCheck },
  ];

  /* ─────────────── Result views ─────────────── */
  if (phase.kind !== "editing") {
    const { snap } = phase;
    const payload = buildPayload(snap, "en");
    const rows = summaryRows(snap, t);
    const fallback = phase.kind === "fallback";

    const mailto = `${company.emailHref}?subject=${encodeURIComponent(
      snap.tab === "booking" ? "Book demo / consulting request" : "Service request",
    )}&body=${encodeURIComponent(payloadToText(payload))}`;

    const copy = async () => {
      try {
        await navigator.clipboard.writeText(payloadToText(payload));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        /* clipboard unavailable */
      }
    };

    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role={fallback ? "alert" : "status"}
        className="cut p-6 outline-none sm:p-8"
      >
        <div className="flex items-start gap-3">
          {fallback ? (
            <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          )}
          <div>
            <h3 className="text-xl font-semibold text-ink">
              {fallback ? t("form.fallback.title") : t("form.success.title")}
            </h3>
            <p className="mt-1.5 text-sm text-ink-2">
              {fallback
                ? phase.failed
                  ? t("form.fallback.errorDescription")
                  : t("form.fallback.description")
                : t("form.success.description")}
            </p>
          </div>
        </div>

        <h4 className="mt-6 text-sm font-medium text-ink-muted">{t("form.success.summary")}</h4>
        <dl className="mt-2 divide-y divide-rule rounded-[6px] border border-rule text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-4">
              <dt className="font-medium text-ink-muted">{label}</dt>
              <dd className="whitespace-pre-wrap break-words text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {fallback ? (
            <>
              <a href={company.phoneHref} className="key key--primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t("form.fallback.callUs", { phone: company.phone })}</span>
              </a>
              <a href={mailto} className="key">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t("form.fallback.emailUs")}</span>
              </a>
              <button type="button" onClick={copy} className="key">
                <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                <span>{copied ? t("form.fallback.copied") : t("form.fallback.copy")}</span>
              </button>
              <button type="button" onClick={() => setPhase({ kind: "editing" })} className="key">
                {t("form.fallback.back")}
              </button>
            </>
          ) : (
            <>
              <a href={company.phoneHref} className="key">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{company.phone}</span>
              </a>
              <button type="button" onClick={reset} className="key key--primary">
                {t("form.success.newRequest")}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  /* ─────────────── Form ─────────────── */
  const isBooking = tab === "booking";

  return (
    <div className="cut overflow-hidden">
      <div
        role="tablist"
        aria-label={t("form.tabsLabel")}
        className="grid grid-cols-1 border-b border-rule bg-paper-2 sm:grid-cols-2"
      >
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active}
              aria-controls="inquiry-panel"
              onClick={() => setTab(id)}
              className={`flex min-h-[52px] items-center justify-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                active
                  ? "border-accent bg-paper text-ink"
                  : "border-transparent text-ink-2 hover:text-ink"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="text-left">{label}</span>
            </button>
          );
        })}
      </div>

      <form
        ref={formRef}
        id="inquiry-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        noValidate
        onSubmit={onSubmit}
        className="space-y-5 p-5 sm:p-8"
      >
        {service && (
          <div className="flex items-center justify-between gap-3 rounded-[6px] border border-rule-2 bg-accent-wash px-4 py-2.5 text-sm">
            <p className="text-ink">
              <span className="font-medium">{t("form.requestedService")}: </span>
              <strong>{t(`services.items.${service.id}.title` as TranslationKey)}</strong>
            </p>
            <button
              type="button"
              onClick={clearService}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-[4px] px-2.5 text-xs font-medium text-ink hover:bg-paper"
              aria-label={t("form.clearService")}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("form.clearService")}</span>
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="f-name" className="field-label">
              {t("form.fields.name")} <span className="text-accent" aria-hidden="true">*</span>
            </label>
            <input
              id="f-name"
              type="text"
              autoComplete="name"
              required
              aria-required="true"
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
              onBlur={touch("name")}
              placeholder={t("form.placeholders.name")}
              className={inputCls("name")}
              {...errorProps("name")}
            />
            <ErrorMsg k="name" />
          </div>

          <div>
            <label htmlFor="f-phone" className="field-label">
              {t("form.fields.phone")} <span className="text-accent" aria-hidden="true">*</span>
            </label>
            <input
              id="f-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              aria-required="true"
              value={values.phone}
              onChange={(e) => set("phone", e.target.value)}
              onBlur={touch("phone")}
              placeholder={t("form.placeholders.phone")}
              className={inputCls("phone")}
              {...errorProps("phone")}
            />
            <ErrorMsg k="phone" />
          </div>
        </div>

        <details className="space-y-4 rounded-[6px] border border-rule-2 bg-paper-2 open:pb-5" open={showAdvanced} onToggle={(e) => setShowAdvanced((e.target as HTMLDetailsElement).open)}>
          <summary className="cursor-pointer select-none px-4 py-3 text-sm font-medium text-ink hover:text-accent">
            {t("form.moreDetails")}
          </summary>
          <div className="space-y-4 px-4">
            <div>
              <label htmlFor="f-email" className="field-label">
                {t("form.fields.email")}
              </label>
              <input
                id="f-email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={touch("email")}
                placeholder={t("form.placeholders.email")}
                className={inputCls("email")}
                {...errorProps("email")}
              />
              <ErrorMsg k="email" />
            </div>

            <div>
              <label htmlFor="f-company" className="field-label">
                {t("form.fields.company")}
              </label>
              <input
                id="f-company"
                type="text"
                autoComplete="organization"
                value={values.company}
                onChange={(e) => set("company", e.target.value)}
                placeholder={t("form.placeholders.company")}
                className="field-input"
              />
            </div>

            <div>
              <label htmlFor="f-location" className="field-label">
                {t("form.fields.location")}
              </label>
              <input
                id="f-location"
                type="text"
                autoComplete="address-level2"
                value={values.location}
                onChange={(e) => set("location", e.target.value)}
                placeholder={t("form.placeholders.location")}
                className="field-input"
              />
            </div>
          </div>
        </details>

        <fieldset data-invalid={show("topics") ? "true" : undefined} tabIndex={-1} className="outline-none">
          <legend className="field-label">
            {t("form.fields.topics")} <span className="text-accent" aria-hidden="true">*</span>{" "}
            <span className="font-normal text-ink-muted">({t("form.fields.topicsHint")})</span>
          </legend>
          <PillGroup
            type="checkbox"
            name="topics"
            options={TOPIC_IDS.map((id) => ({ value: id, label: t(topicKey(id)) }))}
            value={topics}
            onChange={(v) => setTopics(v as TopicId[])}
          />
          <ErrorMsg k="topics" />
        </fieldset>

        <fieldset data-invalid={show("mode") ? "true" : undefined} tabIndex={-1} className="outline-none">
          <legend className="field-label">
            {t("form.fields.mode")} <span className="text-accent" aria-hidden="true">*</span>
          </legend>
          <PillGroup
            type="radio"
            name="mode"
            options={MODE_IDS.map((id) => ({ value: id, label: t(modeKey(id)) }))}
            value={mode}
            onChange={(v) => setMode(v as ModeId)}
          />
          <ErrorMsg k="mode" />
        </fieldset>

        {isBooking && (
          <div className="space-y-5 rounded-[6px] border border-rule-2 bg-paper-2 p-4 sm:p-5">
            <fieldset data-invalid={show("consultType") ? "true" : undefined} tabIndex={-1} className="outline-none">
              <legend className="field-label">
                {t("form.fields.consultType")} <span className="text-accent" aria-hidden="true">*</span>
              </legend>
              <PillGroup
                type="radio"
                name="consultType"
                options={CONSULT_TYPE_IDS.map((id) => ({ value: id, label: t(consultTypeKey(id)) }))}
                value={values.consultType}
                onChange={(v) => set("consultType", v as ConsultTypeId)}
              />
              <ErrorMsg k="consultType" />
            </fieldset>

            <div>
              <label htmlFor="f-date" className="field-label">
                {t("form.fields.date")} <span className="text-accent" aria-hidden="true">*</span>
              </label>
              <input
                id="f-date"
                type="date"
                min={today}
                value={values.date}
                onChange={(e) => set("date", e.target.value)}
                onBlur={touch("date")}
                className={`${inputCls("date")} sm:max-w-xs`}
                {...errorProps("date")}
              />
              <ErrorMsg k="date" />
            </div>

            <fieldset data-invalid={show("slot") ? "true" : undefined} tabIndex={-1} className="outline-none">
              <legend className="field-label">
                {t("form.fields.slot")} <span className="text-accent" aria-hidden="true">*</span>
              </legend>
              <PillGroup
                type="radio"
                name="slot"
                options={SLOT_IDS.map((id) => ({ value: id, label: t(slotKey(id)) }))}
                value={values.slot}
                onChange={(v) => set("slot", v as SlotId)}
              />
              <ErrorMsg k="slot" />
            </fieldset>

            <fieldset data-invalid={show("format") ? "true" : undefined} tabIndex={-1} className="outline-none">
              <legend className="field-label">
                {t("form.fields.format")} <span className="text-accent" aria-hidden="true">*</span>
              </legend>
              <PillGroup
                type="radio"
                name="format"
                options={FORMAT_IDS.map((id) => ({ value: id, label: t(formatKey(id)) }))}
                value={values.format}
                onChange={(v) => set("format", v as FormatId)}
              />
              <ErrorMsg k="format" />
            </fieldset>
          </div>
        )}

        <div>
          <label htmlFor="f-message" className="field-label">
            {t("form.fields.message")} <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <textarea
            id="f-message"
            rows={4}
            required
            aria-required="true"
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={touch("message")}
            placeholder={t("form.placeholders.message")}
            className={`${inputCls("message")} min-h-[7rem] resize-y`}
            {...errorProps("message")}
          />
          <ErrorMsg k="message" />
        </div>

        {/* Honeypot */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="f-website">Website</label>
          <input
            id="f-website"
            type="text"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
            value={values.website_url}
            onChange={(e) => set("website_url", e.target.value)}
          />
        </div>

        {attempts > 0 && Object.keys(errors).length > 0 && (
          <p role="alert" className="rounded-[6px] border border-rule bg-paper-2 px-4 py-3 text-sm font-medium text-ink">
            {t("form.errors.fixErrors")}
          </p>
        )}

        <div className="flex flex-col gap-3 border-t border-rule pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">{t("form.privacy")}</p>
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="key key--primary sm:min-w-[12rem]"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t("form.submitting")}</span>
              </>
            ) : (
              <>
                {isBooking ? (
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{isBooking ? t("form.submitBooking") : t("form.submitService")}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function summaryRows(s: Snapshot, t: (k: TranslationKey) => string): [string, string][] {
  const v = s.values;
  const svc = services.find((x) => x.id === s.serviceId);
  const rows: [string, string | undefined][] = [
    [t("form.summary.type"), s.tab === "booking" ? t("form.summary.typeBooking") : t("form.summary.typeService")],
    [t("form.summary.name"), v.name.trim()],
    [t("form.summary.phone"), v.phone.trim()],
    [t("form.summary.email"), v.email.trim()],
    [t("form.summary.company"), v.company.trim()],
    [t("form.summary.location"), v.location.trim()],
    [t("form.summary.service"), svc ? t(`services.items.${svc.id}.title` as TranslationKey) : undefined],
    [t("form.summary.topics"), s.topics.map((x) => t(topicKey(x))).join(", ")],
    [t("form.summary.mode"), t(modeKey(s.mode))],
  ];
  if (s.tab === "booking" && v.consultType && v.slot && v.format) {
    rows.push(
      [t("form.summary.consultType"), t(consultTypeKey(v.consultType))],
      [t("form.summary.schedule"), `${v.date} (${t(slotKey(v.slot))})`],
      [t("form.summary.format"), t(formatKey(v.format))],
    );
  }
  rows.push([t("form.summary.message"), v.message.trim()]);
  return rows.filter((r): r is [string, string] => Boolean(r[1]));
}
