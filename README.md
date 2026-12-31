# Hack N Klick Tech (HK Tech) — Business Website

Static business website for **Hack N Klick Tech**, a Yangon-based group of technology engineers.
Built with **Vite + React + TypeScript + Tailwind CSS** and `lucide-react` icons. Output is pure static
files (`dist/`) deployed to **GitHub Pages**; form submissions go through a free **Cloudflare Worker** to Telegram.

- Live site: <https://hk.myanmardev.com>
- Features: services catalog with pill filters, engagement models, editable engineer profiles, dual-mode
  inquiry / demo-booking form, EN ⇄ MM language toggle, light/dark theme, mobile quick-action bar.

## Local development

```bash
npm install
cp .env.example .env.local     # optional – set VITE_TELEGRAM_WORKER_URL to test real submissions
npm run dev                    # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on `localhost:5173` |
| `npm run build` | Type-check + production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check:i18n` | Fails if `mm.json` and `en.json` keys differ |

Without `VITE_TELEGRAM_WORKER_URL`, the form still validates and then shows a friendly fallback card with
call / email links and a pre-filled `mailto:` — nothing is sent anywhere.

## Project structure

```
src/
  components/      Navbar, Hero, Services, Engagement, Team, ContactForm, ContactInfo, Footer, MobileBar…
  context/         LanguageContext, ThemeContext, InquiryContext (lets any button pre-fill the form)
  data/
    company.ts     Address, phone, email, map links (single source of truth)
    services.ts    The 12 services, their icons, filter categories and the form topic they pre-select
    team.ts        ← edit your engineers here
    formOptions.ts Form topic / mode / slot ids
  hooks/useTranslation.ts
  i18n/            en.json, mm.json, translate() helper
worker/            Cloudflare Worker (telegram-proxy.js) + setup guide
public/CNAME       Custom domain for GitHub Pages
.github/workflows/deploy.yml
```

## Editing the team — `src/data/team.ts`

The four profiles shipped are **placeholders** (names included). Open [`src/data/team.ts`](src/data/team.ts) and for each person set:

- `name`, `title`, `bio`
- `photo` — drop a square image (≥ 400×400) into `public/team/` and set `photo: "/team/jane.jpg"`.
  If it's omitted or fails to load, a clean initials avatar is shown automatically.
- `accountableFor` — short badges listing exactly what they own (e.g. *Software Architecture*, *Client Demos*, *Tender Technical Specs*)
- `skills` — core tech tags
- `mm` *(optional)* — Burmese overrides for `title`, `bio`, `accountableFor`

Add or remove entries freely; the grid adapts. The comments at the top of the file explain every field.

## Languages & Burmese translations — `src/i18n/`

All visible UI text lives in [`src/i18n/en.json`](src/i18n/en.json); [`src/i18n/mm.json`](src/i18n/mm.json) has the **same keys**.
The `EN | MM` toggle in the navbar switches language (choice is saved in `localStorage`, `<html lang>` becomes `my`,
and `Noto Sans Myanmar` is used for Burmese text).

- `mm.json` currently contains **draft Burmese for navigation, hero, filters, service titles, form labels and topics**; everything else
  is English placeholder text. **Have a native speaker review the draft before launch.**
- To translate more: edit the value for any key in `mm.json`. Keep the key names identical to `en.json`.
- Missing keys fall back to English automatically. Run `npm run check:i18n` after adding keys to `en.json` to find what `mm.json` still needs.
- In components use `const { t } = useTranslation(); t("hero.title")`; `{name}`-style placeholders are supported, e.g. `t("team.photoAlt", { name })`.

## Services — `src/data/services.ts`

Each service has an icon, filter `categories`, and the form `topics` (and optional delivery `mode`) that
**"Request this service"** pre-selects before smooth-scrolling to the form. Titles/descriptions are in the i18n files under `services.items.<id>`.

## Deploying the Cloudflare Worker (form → Telegram)

Full step-by-step guide: **[`worker/README.md`](worker/README.md)** — create the bot with `@BotFather`, get the group `chat_id`,
`npx wrangler deploy`, set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` secrets. Then add the Worker URL to the site:

- GitHub: **Settings → Secrets and variables → Actions → Variables → `VITE_TELEGRAM_WORKER_URL`**
- Local: `.env.local` (see `.env.example`)

> The Worker URL is embedded in the public bundle — that's fine; it's the bot token that must stay secret, and it only exists in Cloudflare.

## Deploying to GitHub Pages + custom domain

> **Base path is automatic.** Until you set a custom domain in **Settings → Pages**, the workflow builds the site for
> `https://<user>.github.io/<repo>/`. As soon as a custom domain is set there, the next deploy builds for `/` instead
> (re-run the workflow after changing the domain). Locally, `VITE_BASE` can override it.

1. Push to `main`. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. The workflow [`deploy.yml`](.github/workflows/deploy.yml) runs `npm ci` → `npm run build` → uploads and deploys `dist/`.
3. **DNS** — at the provider managing `myanmardev.com`, create a `CNAME` record:

   | Type | Name | Value |
   |---|---|---|
   | `CNAME` | `hk` | `<github-username-or-org>.github.io` |

   (`public/CNAME` already contains `hk.myanmardev.com`, so it ships inside every build.)
4. Back in **Settings → Pages**, confirm the custom domain `hk.myanmardev.com`, wait for the DNS check, then enable **Enforce HTTPS**.

## Business details

Edit [`src/data/company.ts`](src/data/company.ts) to change address, phone, email or map links.
Contact details: Building 20, Tharyaraye 3 Street, Mayangone Township, Yangon · `09786579514` · `hktech@myanmardev.com`.

## Theme

Light/dark follows the visitor's `prefers-color-scheme` until they use the navbar toggle; the choice is then stored in `localStorage`
(`hk-theme`). A tiny inline script in `index.html` applies it before first paint to avoid a flash.
