import en from "./en.json";
import mm from "./mm.json";

export type Locale = "en" | "mm";
export const LOCALES: Locale[] = ["en", "mm"];

type Dict = typeof en;

/** Builds a union of dot-separated paths to every string leaf, e.g. "hero.title". */
type Paths<T, P extends string = ""> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Paths<T[K], `${P}${K}.`>;
}[keyof T & string];

export type TranslationKey = Paths<Dict>;

export const dictionaries: Record<Locale, Dict> = { en, mm };

function lookup(dict: unknown, key: string): string | undefined {
  let node: unknown = dict;
  for (const part of key.split(".")) {
    if (node && typeof node === "object" && part in (node as Record<string, unknown>)) {
      node = (node as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof node === "string" ? node : undefined;
}

/** Translate `key` for `locale`, falling back to English, then to the key itself. */
export function translate(
  locale: Locale,
  key: TranslationKey,
  vars?: Record<string, string | number>,
): string {
  const raw = lookup(dictionaries[locale], key) || lookup(dictionaries.en, key) || key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, name: string) =>
    name in vars ? String(vars[name]) : `{${name}}`,
  );
}

/** English label helper used for outgoing messages (Telegram is read by the team in English). */
export const tEn = (key: TranslationKey) => translate("en", key);
