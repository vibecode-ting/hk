/**
 * Services catalog.
 *
 * - Add / remove / reorder services here.
 * - Visible text (title + description) lives in `src/i18n/en.json` (and mm.json) under
 *   `services.items.<id>.title|description` so it can be translated.
 * - `topics` = which "Requirement topics" pills get pre-selected in the contact form when
 *   the visitor clicks "Request this service".
 * - `mode` (optional) = which "Service delivery mode" gets pre-selected.
 * - `categories` = which filter pills the card appears under (it always shows under "All").
 */
import {
  Network,
  Cable,
  PhoneCall,
  Cctv,
  Code2,
  Wrench,
  Truck,
  Headset,
  Compass,
  ClipboardList,
  PackageCheck,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import type { ModeId, TopicId } from "./formOptions";

export type ServiceCategory = "infrastructure" | "security" | "software" | "projects";
export type ServiceFilter = "all" | ServiceCategory;

export const SERVICE_FILTERS: ServiceFilter[] = ["all", "infrastructure", "security", "software", "projects"];

export interface Service {
  id:
    | "networking"
    | "fiber"
    | "pabx"
    | "cctv"
    | "software"
    | "hardware"
    | "onsite"
    | "remote"
    | "consulting"
    | "projects"
    | "installation"
    | "training";
  icon: LucideIcon;
  categories: ServiceCategory[];
  topics: TopicId[];
  mode?: ModeId;
}

export const services: Service[] = [
  { id: "networking", icon: Network, categories: ["infrastructure"], topics: ["networking"] },
  { id: "fiber", icon: Cable, categories: ["infrastructure"], topics: ["fiber"] },
  { id: "pabx", icon: PhoneCall, categories: ["infrastructure"], topics: ["pabx"] },
  { id: "cctv", icon: Cctv, categories: ["security"], topics: ["cctv"], mode: "onsite" },
  { id: "software", icon: Code2, categories: ["software"], topics: ["software"] },
  { id: "hardware", icon: Wrench, categories: ["security"], topics: ["hardware"] },
  { id: "onsite", icon: Truck, categories: ["security"], topics: ["onsite"], mode: "onsite" },
  { id: "remote", icon: Headset, categories: ["software"], topics: ["remote"], mode: "remote" },
  { id: "consulting", icon: Compass, categories: ["projects"], topics: ["consulting"] },
  { id: "projects", icon: ClipboardList, categories: ["projects"], topics: ["tender"], mode: "project" },
  { id: "installation", icon: PackageCheck, categories: ["infrastructure", "projects"], topics: ["onsite"], mode: "onsite" },
  { id: "training", icon: GraduationCap, categories: ["software"], topics: ["training"] },
];
