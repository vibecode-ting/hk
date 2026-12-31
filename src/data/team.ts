/**
 * ───────────────────────────────────────────────────────────────────────────
 *  OUR ENGINEERS — edit this file to update the team section.
 * ───────────────────────────────────────────────────────────────────────────
 *  ⚠ The four profiles below are PLACEHOLDERS. Replace names, titles, bios and
 *    accountability lists with your real team before going live.
 *
 *  How to swap in real people
 *  1. name / title / bio ........ plain text shown on the card.
 *  2. photo ..................... put a square image (≥ 400×400 px, JPG/WebP) in
 *                                 `public/team/` and set  photo: "/team/your-name.jpg".
 *                                 Leave it out (or if the file is missing) and a clean
 *                                 initials avatar is shown instead.
 *  3. accountableFor ............ short badges describing exactly what this person owns.
 *  4. skills .................... core technology / skill tags.
 *  5. mm (optional) ............. Burmese overrides for title / bio / accountableFor.
 *                                 Any field you omit falls back to the English text.
 *  6. accent .................... card accent colour (tailwind class names are fixed below).
 *
 *  Add or remove entries freely — the grid adapts.
 */

export type TeamAccent = "blue" | "emerald" | "violet" | "amber";

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  /** Optional photo path, e.g. "/team/software-lead.jpg" (file lives in /public/team). */
  photo?: string;
  /** Exact areas this person is accountable for. */
  accountableFor: string[];
  /** Core tech / skill tags. */
  skills: string[];
  accent: TeamAccent;
  /** Optional Burmese overrides. */
  mm?: Partial<Pick<TeamMember, "title" | "bio" | "accountableFor">>;
}

export const team: TeamMember[] = [
  {
    id: "software-lead",
    name: "Min Thu Aung",
    title: "Software, Systems & Automation Lead",
    bio: "Designs and ships custom business software and keeps clients' systems talking to each other. Leads live demos so you can see the solution working before you commit.",
    photo: undefined, // e.g. "/team/min-thu-aung.jpg"
    accountableFor: ["Software Architecture", "Client Demos", "Workflow Automation", "Tender Technical Specs"],
    skills: ["TypeScript", "React", "Node.js", "REST APIs", "PostgreSQL", "Linux"],
    accent: "blue",
  },
  {
    id: "network-engineer",
    name: "Kyaw Zin Htet",
    title: "Network, Fiber & Infrastructure Engineer",
    bio: "Builds reliable office and campus networks — from structured cabling and firewalls to fiber backbones tested end to end with OTDR.",
    accountableFor: ["Network Design", "Fiber Splicing & OTDR Reports", "Firewall & Wi-Fi Rollouts", "Site Surveys"],
    skills: ["LAN / WAN", "MikroTik", "Cisco", "Fusion Splicing", "OTDR", "Enterprise Wi-Fi"],
    accent: "emerald",
  },
  {
    id: "telecom-specialist",
    name: "Thandar Myint",
    title: "PABX, IP Telecom & CCTV Specialist",
    bio: "Specialises in office telephony and surveillance — from IP-PBX and intercom rollouts to camera layouts with secure remote viewing on your phone.",
    accountableFor: ["PABX / IP-PBX Commissioning", "CCTV Design & NVR Setup", "Intercom Systems", "Remote Viewing Setup"],
    skills: ["Asterisk", "VoIP / SIP", "IP Cameras", "NVR / DVR", "PoE Switching", "Intercoms"],
    accent: "violet",
  },
  {
    id: "field-lead",
    name: "Ei Mon Phyo",
    title: "Hardware, Field Operations & IT Training Lead",
    bio: "Runs our technician dispatch across Yangon, keeps hardware healthy, and teaches client teams the practical skills to run their own IT.",
    accountableFor: ["Field Dispatch & SLAs", "Hardware Supply & Repair", "Team Training & Workshops", "Handover Documentation"],
    skills: ["Servers & Workstations", "Troubleshooting", "Windows / Linux Admin", "Asset Management", "Training"],
    accent: "amber",
  },
];
