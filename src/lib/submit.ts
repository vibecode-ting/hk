/**
 * Form submission → Cloudflare Worker → Telegram.
 * The Telegram bot token never reaches the browser; only the Worker URL does.
 */

/** Configured at build time via `VITE_TELEGRAM_WORKER_URL` (see .env.example). */
export const WORKER_URL: string = (import.meta.env.VITE_TELEGRAM_WORKER_URL ?? "").trim();

export interface SubmissionPayload {
  type: "service" | "booking";
  name: string;
  phone: string;
  email: string;
  company: string;
  location: string;
  /** Human-readable English labels of the selected topics. */
  topics: string[];
  deliveryMode: string;
  /** Service card the visitor clicked, if any. */
  service?: string;
  // Booking-only
  consultationType?: string;
  preferredDate?: string;
  timeSlot?: string;
  meetingFormat?: string;
  message: string;
  /** Honeypot — must stay empty. */
  website_url: string;
  /** UI language when submitted. */
  lang: string;
}

export type SubmitResult =
  | { status: "sent" }
  | { status: "not-configured" }
  | { status: "failed"; error: string };

export async function submitInquiry(payload: SubmissionPayload): Promise<SubmitResult> {
  if (!WORKER_URL) return { status: "not-configured" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        const data = (await res.json()) as { error?: string };
        if (data.error) detail = data.error;
      } catch {
        /* non-JSON body */
      }
      return { status: "failed", error: detail };
    }
    return { status: "sent" };
  } catch (err) {
    return { status: "failed", error: err instanceof Error ? err.message : "Network error" };
  } finally {
    clearTimeout(timer);
  }
}

/** Plain-text version of a submission (used for mailto: body and "Copy summary"). */
export function payloadToText(p: SubmissionPayload): string {
  const booking = p.type === "booking";
  const lines: (string | null)[] = [
    booking ? "[BOOK DEMO / CONSULTING]" : "[NEW SERVICE REQUEST]",
    `Name: ${p.name}`,
    `Phone: ${p.phone}`,
    p.email ? `Email: ${p.email}` : null,
    p.company ? `Company: ${p.company}` : null,
    p.location ? `Location: ${p.location}` : null,
    p.service ? `Service: ${p.service}` : null,
    `Topics: ${p.topics.join(", ")}`,
    `Delivery: ${p.deliveryMode}`,
    booking ? `Consultation: ${p.consultationType}` : null,
    booking ? `Schedule: ${p.preferredDate} · ${p.timeSlot}` : null,
    booking ? `Format: ${p.meetingFormat}` : null,
    "",
    "Details:",
    p.message,
  ];
  return lines.filter((l): l is string => l !== null).join("\n");
}
