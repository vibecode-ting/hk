/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Cloudflare Worker URL that relays form submissions to Telegram. */
  readonly VITE_TELEGRAM_WORKER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
