import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../hooks/useTranslation";
import type { TranslationKey } from "../i18n";

type PipelineMode = "network" | "software" | "telecom";

const PIPELINES: Record<
  PipelineMode,
  {
    inputFile: string;
    outputFile: string;
    inputs: string[];
    outputs: string[];
  }
> = {
  network: {
    inputFile: "site-audit.json",
    outputFile: "topology.plan",
    inputs: [
      '{ "sites": "Yangon HQ + 2 branches",',
      '  "uplink": "dual-ISP + fiber",',
      '  "security": "VLAN + firewall",',
      '  "testing": "OTDR certification" }',
    ],
    outputs: [
      "router.core   -> BGP/failover active",
      "fiber.trunk   -> 0.18 dB loss verified",
      "switch.access -> 802.1Q VLAN tagged",
      "report.hand   -> OTDR PDF + diagram",
    ],
  },
  software: {
    inputFile: "workflow.spec",
    outputFile: "release.ts",
    inputs: [
      "target: 'Web app + Telegram relay',",
      "locale: 'Burmese primary, EN fallback',",
      "database: 'PostgreSQL backup daily',",
      "hosting: 'Cloudflare + static edge'",
    ],
    outputs: [
      "ui.i18n       -> Noto Sans Myanmar",
      "api.worker    -> validated JSON relay",
      "db.schema     -> indexed & migrated",
      "ci.deploy     -> zero-downtime build",
    ],
  },
  telecom: {
    inputFile: "office-comms.yml",
    outputFile: "commission.log",
    inputs: [
      "pabx: 'IP-PBX 64 extensions',",
      "intercom: 'door + floor routing',",
      "surveillance: 'IP cameras + NVR',",
      "mobile_view: 'TLS remote client'",
    ],
    outputs: [
      "sip.server    -> extensions online",
      "ring.group    -> reception -> dept",
      "nvr.storage   -> 30-day retention",
      "app.client    -> mobile stream ready",
    ],
  },
};

const MODES: PipelineMode[] = ["network", "software", "telecom"];

export function CodePipeline() {
  const { t } = useTranslation();
  const [mode, setMode] = useState<PipelineMode>("network");
  const [drawn, setDrawn] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const data = PIPELINES[mode];

  return (
    <div ref={sectionRef} className="mt-16 border-t border-rule pt-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h3 className="text-2xl font-semibold text-ink">{t("services.pipeline.title")}</h3>
          <p className="mt-2 max-w-2xl text-base text-ink-2">{t("services.pipeline.subtitle")}</p>
        </div>

        <div role="tablist" aria-label={t("services.pipeline.modesLabel")} className="tray self-start">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className="tray-btn"
            >
              {t(`services.pipeline.modes.${m}` as TranslationKey)}
            </button>
          ))}
        </div>
      </div>

      {/* Cobalt Dual-Pane Graphite Mapping */}
      <div className="cut--graphite mt-8 overflow-hidden">
        <div className="grid grid-cols-1 border-b border-graphite-rule text-xs font-mono text-graphite-muted md:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)]">
          <div className="flex items-center justify-between px-4 py-2.5">
            <span>{data.inputFile}</span>
            <span>{t("services.pipeline.inputLabel")}</span>
          </div>
          <div className="hidden border-x border-graphite-rule md:block" aria-hidden="true" />
          <div className="flex items-center justify-between border-t border-graphite-rule px-4 py-2.5 md:border-t-0">
            <span>{data.outputFile}</span>
            <span className="text-accent-2">{t("services.pipeline.outputLabel")}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center md:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)]">
          <pre className="m-0 overflow-x-auto px-4 py-5 font-mono text-sm leading-relaxed text-graphite-ink">
            <code>
              {data.inputs.map((line, i) => (
                <span key={`${mode}-in-${i}`} className="block">
                  {line}
                </span>
              ))}
            </code>
          </pre>

          {/* Animated SVG hairline connectors */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 120"
            className="hidden h-full w-full text-accent-2 md:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
          >
            {[20, 46, 72, 98].map((y, idx) => (
              <path
                key={y}
                d={`M 0 ${y} C 30 ${y}, 50 ${y}, 80 ${y}`}
                style={{
                  strokeDasharray: 100,
                  strokeDashoffset: drawn ? 0 : 100,
                  transition: `stroke-dashoffset var(--dur-long) var(--ease-out) ${idx * 90}ms`,
                }}
              />
            ))}
          </svg>

          <pre className="m-0 overflow-x-auto border-t border-graphite-rule bg-graphite-2 px-4 py-5 font-mono text-sm leading-relaxed text-accent-2 md:border-t-0">
            <code>
              {data.outputs.map((line, i) => (
                <span key={`${mode}-out-${i}`} className="block">
                  {line}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
