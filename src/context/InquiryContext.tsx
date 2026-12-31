import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { FormTab, ModeId, TopicId } from "../data/formOptions";
import type { Service } from "../data/services";

/**
 * Shared state that lets any part of the page (navbar, hero, service cards, mobile bar)
 * drive the contact form: switch tab, pre-select topics / mode, then scroll to it.
 */
interface InquiryState {
  tab: FormTab;
  topics: TopicId[];
  mode: ModeId | "";
  serviceId: Service["id"] | null;
}

interface InquiryContextValue extends InquiryState {
  setTab: (t: FormTab) => void;
  setTopics: (t: TopicId[]) => void;
  setMode: (m: ModeId | "") => void;
  clearService: () => void;
  /** Pre-select a service's topic (+ mode), switch to the inquiry tab and scroll to the form. */
  requestService: (service: Service) => void;
  /** Open the form on a given tab and scroll to it. */
  openForm: (tab: FormTab) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export const FORM_SECTION_ID = "inquiry";

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (history.replaceState) history.replaceState(null, "", `#${id}`);
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<InquiryState>({ tab: "service", topics: [], mode: "", serviceId: null });

  const scrollSoon = () => {
    // Wait a frame so the form has re-rendered with its new tab / selections.
    requestAnimationFrame(() => scrollToId(FORM_SECTION_ID));
  };

  const requestService = useCallback((service: Service) => {
    setState((s) => ({
      tab: "service",
      topics: [...service.topics],
      // Keep a mode the visitor chose themselves, but drop one auto-set by a previous service card.
      mode: service.mode ?? (s.serviceId ? "" : s.mode),
      serviceId: service.id,
    }));
    scrollSoon();
  }, []);

  const openForm = useCallback((tab: FormTab) => {
    setState((s) => ({ ...s, tab }));
    scrollSoon();
  }, []);

  const value = useMemo<InquiryContextValue>(
    () => ({
      ...state,
      setTab: (tab) => setState((s) => ({ ...s, tab })),
      setTopics: (topics) => setState((s) => ({ ...s, topics })),
      setMode: (mode) => setState((s) => ({ ...s, mode })),
      clearService: () => setState((s) => ({ ...s, serviceId: null })),
      requestService,
      openForm,
    }),
    [state, requestService, openForm],
  );

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used inside <InquiryProvider>");
  return ctx;
}
