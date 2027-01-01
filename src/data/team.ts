/**
 * ───────────────────────────────────────────────────────────────────────────
 *  OUR ENGINEERS — edit this file to update the team section.
 * ───────────────────────────────────────────────────────────────────────────
 *  Note: These four profiles are the current roster placeholders. Update names,
 *  titles, bios, photos, and accountability lists as needed.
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
  /** Burmese overrides for title / bio / accountableFor. */
  mm?: Partial<Pick<TeamMember, "title" | "bio" | "accountableFor">>;
}

export const team: TeamMember[] = [
  {
    id: "software-lead",
    name: "Min Thu Aung",
    title: "Software, Systems & Automation Lead",
    bio: "Designs and ships custom business software and keeps clients\u2019 systems talking to each other. Leads live demos so you can see the solution working before you commit.",
    photo: undefined,
    accountableFor: ["Software Architecture", "Client Demos", "Workflow Automation", "Tender Technical Specs"],
    skills: ["TypeScript", "React", "Node.js", "REST APIs", "PostgreSQL", "Linux"],
    accent: "blue",
    mm: {
      title: "Software၊ စနစ်ပိုင်းနှင့် Automation ဦးဆောင်အင်ဂျင်နီယာ",
      bio: "လုပ်ငန်းသုံး Software များကို ဒီဇိုင်းဆွဲရေးသားပြီး စနစ်အချင်းချင်း ချိတ်ဆက်အလုပ်လုပ်နိုင်ရန် တာဝန်ယူပါသည်။ မဆုံးဖြတ်မီ လက်တွေ့ Demo ဖြင့် စမ်းသပ်ပြသပေးပါသည်။",
      accountableFor: [
        "Software ဗိသုကာဒီဇိုင်း",
        "Client Demo ပြသခြင်း",
        "Workflow အလိုအလျောက်စနစ်",
        "တင်ဒါ နည်းပညာသတ်မှတ်ချက်",
      ],
    },
  },
  {
    id: "network-engineer",
    name: "Kyaw Zin Htet",
    title: "Network, Fiber & Infrastructure Engineer",
    bio: "Builds reliable office and campus networks, from structured cabling and firewalls to fiber backbones tested end to end with OTDR.",
    accountableFor: ["Network Design", "Fiber Splicing & OTDR Reports", "Firewall & Wi-Fi Rollouts", "Site Surveys"],
    skills: ["LAN / WAN", "MikroTik", "Cisco", "Fusion Splicing", "OTDR", "Enterprise Wi-Fi"],
    accent: "emerald",
    mm: {
      title: "Network၊ Fiber နှင့် အခြေခံအဆောက်အအုံ အင်ဂျင်နီယာ",
      bio: "ရုံးနှင့် ကျောင်းဝင်း Network များကို Structured Cabling နှင့် Firewall မှအစ OTDR ဖြင့် အစအဆုံး စစ်ဆေးပြီးသား Fiber Backbone အထိ တည်ဆောက်ပေးပါသည်။",
      accountableFor: [
        "Network ဒီဇိုင်းရေးဆွဲခြင်း",
        "Fiber ဆက်ခြင်းနှင့် OTDR အစီရင်ခံစာ",
        "Firewall နှင့် Wi-Fi တပ်ဆင်ခြင်း",
        "နေရာကွင်းဆင်း စစ်ဆေးခြင်း",
      ],
    },
  },
  {
    id: "telecom-specialist",
    name: "Thandar Myint",
    title: "PABX, IP Telecom & CCTV Specialist",
    bio: "Specialises in office telephony and surveillance, from IP-PBX and intercom rollouts to camera layouts with secure remote viewing on your phone.",
    accountableFor: ["PABX / IP-PBX Commissioning", "CCTV Design & NVR Setup", "Intercom Systems", "Remote Viewing Setup"],
    skills: ["Asterisk", "VoIP / SIP", "IP Cameras", "NVR / DVR", "PoE Switching", "Intercoms"],
    accent: "violet",
    mm: {
      title: "PABX၊ IP ဆက်သွယ်ရေးနှင့် CCTV အထူးပြုအင်ဂျင်နီယာ",
      bio: "ရုံးတွင်း ဖုန်းစနစ် (IP-PBX)၊ Intercom များနှင့် ဖုန်းမှ လုံခြုံစွာ ကြည့်ရှုနိုင်သည့် CCTV ကင်မရာစနစ်များကို ဒီဇိုင်းဆွဲ တပ်ဆင်ပေးပါသည်။",
      accountableFor: [
        "PABX / IP-PBX စတင်တပ်ဆင်ခြင်း",
        "CCTV ဒီဇိုင်းနှင့် NVR ချိန်ညှိခြင်း",
        "Intercom စနစ်များ",
        "အဝေးထိန်း ကြည့်ရှုမှုစနစ်",
      ],
    },
  },
  {
    id: "field-lead",
    name: "Ei Mon Phyo",
    title: "Hardware, Field Operations & IT Training Lead",
    bio: "Runs technician dispatch across Yangon, keeps hardware healthy, and teaches client teams the practical skills to run their own IT.",
    accountableFor: ["Field Dispatch & SLAs", "Hardware Supply & Repair", "Team Training & Workshops", "Handover Documentation"],
    skills: ["Servers & Workstations", "Troubleshooting", "Windows / Linux Admin", "Asset Management", "Training"],
    accent: "amber",
    mm: {
      title: "Hardware၊ ကွင်းဆင်းဝန်ဆောင်မှုနှင့် IT သင်တန်း ဦးဆောင်သူ",
      bio: "ရန်ကုန်တစ်ဝန်း ကွင်းဆင်းနည်းပညာရှင် စေလွှတ်မှု၊ Hardware ပြုပြင်ထိန်းသိမ်းမှုနှင့် ဝန်ထမ်းများအတွက် လက်တွေ့ IT သင်တန်းများကို ဦးဆောင်ပါသည်။",
      accountableFor: [
        "ကွင်းဆင်းစေလွှတ်မှုနှင့် SLA",
        "Hardware ပံ့ပိုးမှုနှင့် ပြုပြင်ခြင်း",
        "အဖွဲ့လိုက် သင်တန်းနှင့် Workshop",
        "လွှဲပြောင်းမှတ်တမ်း စာရွက်စာတမ်း",
      ],
    },
  },
];
