import { useEffect, useState } from "react";
import { ArrowRight, CalendarCheck, Pause, Play } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { useInquiry, scrollToId } from "../context/InquiryContext";
import type { TranslationKey } from "../i18n";
import { AsciiSignalCanvas } from "./AsciiSignalCanvas";

type SpecId = "network" | "software" | "telecom";

interface CodeLine {
  text: string;
  accent?: boolean;
  muted?: boolean;
}

const SPECS: Record<SpecId, { label: string; lines: CodeLine[]; output: string }> = {
  network: {
    label: "network.yml",
    lines: [
      { text: "site: mayangone-hq.yangon", muted: true },
      { text: "backbone: single-mode-fiber-10g", accent: true },
      { text: "otdr_loss: 0.18 dB/km [verified]" },
      { text: "vlan_10: office-lan (redundant)" },
      { text: "vlan_20: enterprise-wifi-6" },
      { text: "firewall: failover-active-standby", accent: true },
    ],
    output: "link-up 10Gbps, 0 packet drops",
  },
  software: {
    label: "deploy.ts",
    lines: [
      { text: "import { buildSystem } from '@hk-tech/core'", muted: true },
      { text: "const stack = buildSystem({", accent: true },
      { text: "  api: 'REST + PostgreSQL'," },
      { text: "  ui: 'Myanmar + English (Unicode)'," },
      { text: "  monitoring: 'on-site + remote SLA'," },
      { text: "})", accent: true },
    ],
    output: "build ok, API 200 OK, SLA active",
  },
  telecom: {
    label: "sip-pbx.conf",
    lines: [
      { text: "[hk-office-pbx] ; Asterisk IP-PBX", muted: true },
      { text: "codec: ulaw, alaw, opus", accent: true },
      { text: "extensions: 101..164 (PoE desk)" },
      { text: "cctv_nvr: 32ch-poe-raid1" },
      { text: "remote_view: encrypted-tls", accent: true },
      { text: "dispatch: yangon-door-to-door" },
    ],
    output: "sip-trunk registered, 32 cams online",
  },
};

const SPEC_ORDER: SpecId[] = ["network", "software", "telecom"];

const pillars: ("hardware" | "infrastructure" | "telecom" | "software" | "field")[] = [
  "hardware",
  "infrastructure",
  "telecom",
  "software",
  "field",
];

export function Hero() {
  const { t } = useTranslation();
  const { openForm } = useInquiry();

  const [spec, setSpec] = useState<SpecId>("network");
  const [activeLine, setActiveLine] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (paused || hovered || reduce) return;

    const timer = window.setInterval(() => {
      setActiveLine((prev) => {
        const next = prev + 1;
        if (next >= SPECS[spec].lines.length) {
          setSpec((cur) => SPEC_ORDER[(SPEC_ORDER.indexOf(cur) + 1) % SPEC_ORDER.length]);
          return 0;
        }
        return next;
      });
    }, 1150);

    return () => window.clearInterval(timer);
  }, [paused, hovered, spec]);

  const currentSpec = SPECS[spec];

  return (
    <section
      id="top"
      className="relative flex min-h-[min(calc(100dvh-4rem),52rem)] items-center border-b border-rule bg-paper"
    >
      <AsciiSignalCanvas />

      <div className="container relative z-10 py-10 lg:py-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left 5 columns: Display head, single lead, actions, scope strip */}
          <div className="min-w-0 lg:col-span-5">
            <h1 className="text-ink">{t("hero.title")}</h1>
            <p className="lead mt-5">{t("hero.subtitle")}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="key key--primary"
                onClick={() => openForm("service")}
              >
                {t("hero.ctaQuote")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="key"
                onClick={() => openForm("booking")}
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                {t("hero.ctaBook")}
              </button>
            </div>

            <ul className="mt-8 grid grid-cols-2 border-t border-rule pt-4 text-sm text-ink-2">
              <li className="py-1.5 pr-3 font-medium">{t("hero.highlights.onsiteRemote")}</li>
              <li className="py-1.5 pr-3 font-medium">{t("hero.highlights.doorToDoor")}</li>
              <li className="py-1.5 pr-3 font-medium">{t("hero.highlights.b2b")}</li>
              <li className="py-1.5 pr-3 font-medium">{t("hero.highlights.softwareTraining")}</li>
            </ul>
          </div>

          {/* Right 7 columns: Cobalt graphite engineering console */}
          <div className="min-w-0 lg:col-span-7">
            <div
              className="cut--graphite overflow-hidden"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={() => setHovered(false)}
            >
              {/* Console top bar: file tabs + pause control */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-graphite-rule px-4 py-3">
                <div role="tablist" aria-label={t("hero.console.label")} className="flex flex-wrap items-center gap-1">
                  {SPEC_ORDER.map((id) => {
                    const selected = spec === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => {
                          setSpec(id);
                          setActiveLine(0);
                        }}
                        className={`min-h-[36px] rounded-[4px] border px-3 font-mono text-xs transition-colors ${
                          selected
                            ? "border-accent-2 bg-graphite-2 text-graphite-ink"
                            : "border-transparent text-graphite-muted hover:text-graphite-ink"
                        }`}
                      >
                        {t(`hero.console.tabs.${id}` as TranslationKey)}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-accent-2">
                    {paused ? t("hero.console.paused") : t("hero.console.live")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? t("hero.console.play") : t("hero.console.pause")}
                    aria-pressed={paused}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] border border-graphite-rule px-2.5 text-xs text-graphite-ink transition-colors hover:border-accent-2"
                  >
                    {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{paused ? t("hero.console.play") : t("hero.console.pause")}</span>
                  </button>
                </div>
              </div>

              {/* Animated code lines */}
              <div className="border-b border-graphite-rule py-3" aria-live="off">
                {currentSpec.lines.map((line, i) => {
                  const isActive = i === activeLine;
                  return (
                    <div
                      key={`${spec}-${i}`}
                      className={`code-line transition-colors ${isActive ? "code-line--active" : ""}`}
                    >
                      <span className="select-none text-right font-mono text-xs text-graphite-muted num">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <code
                        className={`min-w-0 break-words font-mono ${
                          line.accent
                            ? "code-token-accent"
                            : line.muted
                              ? "code-token-muted"
                              : "text-graphite-ink"
                        }`}
                      >
                        {line.text}
                        {isActive && <span className="code-caret" aria-hidden="true" />}
                      </code>
                    </div>
                  );
                })}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-graphite-rule px-4 pt-2.5 text-xs text-graphite-muted">
                  <span className="font-mono text-accent-2">{currentSpec.output}</span>
                  <span className="font-sans">{t("hero.panelStatus")}</span>
                </div>
              </div>

              {/* 5 core engineering layers */}
              <div className="grid grid-cols-1 divide-y divide-graphite-rule sm:grid-cols-2 sm:divide-y-0">
                {pillars.map((id, idx) => (
                  <div
                    key={id}
                    className={`flex items-baseline justify-between gap-3 px-4 py-2.5 text-sm ${
                      idx >= 2 ? "sm:border-t sm:border-graphite-rule" : ""
                    } ${idx % 2 === 1 ? "sm:border-l sm:border-graphite-rule" : ""} ${
                      idx === 4 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span className="font-medium text-graphite-ink">
                      {t(`hero.pillars.${id}` as TranslationKey)}
                    </span>
                    <span className="text-right text-xs text-graphite-muted">
                      {t(`hero.pillarsDesc.${id}` as TranslationKey)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-graphite-rule bg-graphite-2 px-4 py-2.5">
                <span className="text-xs text-graphite-muted">{t("hero.console.hint")}</span>
                <button
                  type="button"
                  onClick={() => scrollToId("services")}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent-2 hover:underline"
                >
                  <span>{t("nav.services")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
