import type { TranslationKey } from "../i18n";

/** Requirement topics — ids are stable; labels live in i18n under `form.topics.<id>`. */
export const TOPIC_IDS = [
  "consulting",
  "cctv",
  "networking",
  "fiber",
  "pabx",
  "software",
  "hardware",
  "onsite",
  "remote",
  "tender",
  "training",
  "other",
] as const;
export type TopicId = (typeof TOPIC_IDS)[number];

export const MODE_IDS = ["onsite", "remote", "project", "unsure"] as const;
export type ModeId = (typeof MODE_IDS)[number];

export const CONSULT_TYPE_IDS = ["demo", "architecture", "survey"] as const;
export type ConsultTypeId = (typeof CONSULT_TYPE_IDS)[number];

export const SLOT_IDS = ["morning", "afternoon", "evening"] as const;
export type SlotId = (typeof SLOT_IDS)[number];

export const FORMAT_IDS = ["onsite", "video", "phone"] as const;
export type FormatId = (typeof FORMAT_IDS)[number];

export type FormTab = "service" | "booking";

export const topicKey = (id: TopicId) => `form.topics.${id}` as TranslationKey;
export const modeKey = (id: ModeId) => `form.modes.${id}` as TranslationKey;
export const consultTypeKey = (id: ConsultTypeId) => `form.consultTypes.${id}` as TranslationKey;
export const slotKey = (id: SlotId) => `form.slots.${id}` as TranslationKey;
export const formatKey = (id: FormatId) => `form.formats.${id}` as TranslationKey;
