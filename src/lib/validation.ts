/** Strip spaces, dashes, dots and parentheses from a phone number. */
export const normalizePhone = (raw: string) => raw.replace(/[\s\-.()]/g, "");

/**
 * Myanmar mobile numbers: `09` + 7–9 digits (e.g. 09786579514)
 * or the international form `+959…` / `959…`.
 */
export const isMyanmarMobile = (raw: string) => /^(?:\+?959|09)\d{7,9}$/.test(normalizePhone(raw));

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** Today as YYYY-MM-DD in the visitor's local timezone (used for <input type="date" min>). */
export function todayISO(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
