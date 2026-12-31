/**
 * HK Tech — Telegram relay (Cloudflare Worker)
 *
 * Receives JSON form submissions from https://hk.myanmardev.com and forwards them
 * to a Telegram chat via the Bot API, so the bot token never appears in frontend code.
 *
 * Required secrets (never commit them):
 *   TELEGRAM_BOT_TOKEN  – token from @BotFather
 *   TELEGRAM_CHAT_ID    – id of the group / chat that should receive requests
 *
 * See worker/README.md for setup.
 */

const ALLOWED_ORIGINS = [
  "https://hk.myanmardev.com",
  "http://localhost:5173",
  // To test the form from the temporary GitHub Pages URL, add:
  // "https://<github-username>.github.io",
];

const MAX_BODY_BYTES = 20_000;
const LIMITS = { short: 200, email: 254, message: 2000 };

const TELEGRAM_API = "https://api.telegram.org";

/* ───────────────────────── helpers ───────────────────────── */

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...(origin ? corsHeaders(origin) : { Vary: "Origin" }),
    },
  });
}

/** Escape user input for Telegram's HTML parse mode. */
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Coerce to a trimmed, length-limited single-line string (strips control chars). */
function clean(value, max = LIMITS.short) {
  if (typeof value !== "string") return "";
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

const oneLine = (value, max) => clean(value, max).replace(/\s+/g, " ");

function line(label, value) {
  return value ? `${label}: ${esc(value)}` : null;
}

/* ───────────────────────── message ───────────────────────── */

export function formatMessage(p) {
  const isBooking = p.type === "booking";
  const title = isBooking ? "📅 <b>[BOOK DEMO / CONSULTING]</b>" : "🛠 <b>[NEW SERVICE REQUEST]</b>";

  const topics = p.topics.map((t) => `  • ${esc(t)}`).join("\n");

  const sections = [
    title,
    [
      "<b>👤 Contact</b>",
      line("Name", p.name),
      line("Phone", p.phone),
      line("Email", p.email),
      line("Company", p.company),
      line("Location", p.location),
    ],
    [
      "<b>📋 Request</b>",
      line("Service card", p.service),
      `Topics:\n${topics}`,
      line("Delivery mode", p.deliveryMode),
    ],
    isBooking
      ? [
          "<b>🗓 Schedule</b>",
          line("Consultation", p.consultationType),
          line("Date", p.preferredDate),
          line("Time slot", p.timeSlot),
          line("Meeting format", p.meetingFormat),
        ]
      : null,
    ["<b>📝 Details</b>", esc(p.message)],
    [
      `<i>Received ${esc(
        new Intl.DateTimeFormat("en-GB", {
          dateStyle: "medium",
          timeStyle: "short",
          timeZone: "Asia/Yangon",
        }).format(new Date()),
      )} (Yangon) · site language: ${esc(p.lang || "en")}</i>`,
    ],
  ];

  return sections
    .filter(Boolean)
    .map((s) => (Array.isArray(s) ? s.filter(Boolean).join("\n") : s))
    .join("\n\n")
    .slice(0, 4000); // Telegram hard limit is 4096
}

/* ───────────────────────── validation ───────────────────────── */

function normalize(input) {
  const topics = Array.isArray(input.topics)
    ? input.topics.map((t) => oneLine(t, 80)).filter(Boolean).slice(0, 15)
    : [];

  return {
    type: input.type === "booking" ? "booking" : "service",
    name: oneLine(input.name),
    phone: oneLine(input.phone, 40),
    email: oneLine(input.email, LIMITS.email),
    company: oneLine(input.company),
    location: oneLine(input.location),
    service: oneLine(input.service),
    topics,
    deliveryMode: oneLine(input.deliveryMode, 80),
    consultationType: oneLine(input.consultationType, 80),
    preferredDate: oneLine(input.preferredDate, 20),
    timeSlot: oneLine(input.timeSlot, 40),
    meetingFormat: oneLine(input.meetingFormat, 40),
    message: clean(input.message, LIMITS.message),
    lang: oneLine(input.lang, 5),
  };
}

function validate(p) {
  if (!p.name) return "Name is required";
  if (!p.phone) return "Phone is required";
  if (p.topics.length === 0) return "At least one topic is required";
  if (!p.message) return "Message is required";
  return null;
}

/* ───────────────────────── handler ───────────────────────── */

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const originAllowed = origin && ALLOWED_ORIGINS.includes(origin);

    // CORS preflight
    if (request.method === "OPTIONS") {
      return originAllowed
        ? new Response(null, { status: 204, headers: corsHeaders(origin) })
        : new Response(null, { status: 403 });
    }

    if (request.method !== "POST") {
      return json({ error: "Method not allowed" }, 405, originAllowed ? origin : null);
    }

    // Strict CORS: only the production site (and local dev) may call this Worker.
    if (!originAllowed) return json({ error: "Origin not allowed" }, 403, null);

    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
      console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID secret");
      return json({ error: "Server not configured" }, 500, origin);
    }

    // Read the body with a size cap
    let raw;
    try {
      raw = await request.text();
    } catch {
      return json({ error: "Invalid request" }, 400, origin);
    }
    if (raw.length > MAX_BODY_BYTES) return json({ error: "Payload too large" }, 413, origin);

    let input;
    try {
      input = JSON.parse(raw);
    } catch {
      return json({ error: "Invalid JSON" }, 400, origin);
    }
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      return json({ error: "Invalid JSON" }, 400, origin);
    }

    // Honeypot: real visitors never fill this hidden field.
    if (typeof input.website_url === "string" && input.website_url.trim() !== "") {
      return json({ error: "Rejected" }, 400, origin);
    }

    const payload = normalize(input);
    const problem = validate(payload);
    if (problem) return json({ error: problem }, 422, origin);

    let tgRes;
    try {
      tgRes = await fetch(`${TELEGRAM_API}/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: formatMessage(payload),
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      });
    } catch (err) {
      console.error("Telegram request failed", err);
      return json({ error: "Upstream unavailable" }, 502, origin);
    }

    if (!tgRes.ok) {
      // Log details server-side only (never echo them — they could reveal config).
      console.error("Telegram error", tgRes.status, await tgRes.text().catch(() => ""));
      return json({ error: "Could not deliver message" }, 502, origin);
    }

    return json({ ok: true }, 200, origin);
  },
};
