# Telegram relay — Cloudflare Worker

A tiny, free-tier [Cloudflare Worker](https://developers.cloudflare.com/workers/) that receives the website's
contact / demo-booking form (JSON `POST`) and forwards it to a Telegram chat. The Telegram **bot token lives only
in Cloudflare secrets** — it is never shipped to the browser.

What the Worker does:

- Accepts `POST` JSON only, with **strict CORS**: `https://hk.myanmardev.com` and `http://localhost:5173` (dev).
  Any other `Origin` gets `403`.
- Rejects the request (`400`) if the hidden honeypot field `website_url` is non-empty.
- Validates + length-limits every field, **HTML-escapes** all user input, and sends it with Telegram `parse_mode: HTML`.
- Labels messages `[NEW SERVICE REQUEST]` or `[BOOK DEMO / CONSULTING]` and lists contact info, topics, delivery mode,
  schedule (bookings only) and the message body.
- Reads `env.TELEGRAM_BOT_TOKEN` and `env.TELEGRAM_CHAT_ID`.

## Setup

### 1. Create the Telegram bot

1. In Telegram, open **[@BotFather](https://t.me/BotFather)** and send `/newbot`.
2. Choose a name (e.g. `HK Tech Requests`) and a username ending in `bot`.
3. BotFather replies with a **token** like `123456789:AAH...`. Keep it private — this is `TELEGRAM_BOT_TOKEN`.

### 2. Get the group `chat_id`

1. Create a Telegram **group** for your team and **add your bot** to it.
2. Send any message in the group (e.g. `hello`). If the bot doesn't see it, make the bot a group admin or
   disable privacy via BotFather → `/mybots` → *Bot Settings* → *Group Privacy* → *Turn off*.
3. Open this URL in a browser (replace `<TOKEN>`):

   ```
   https://api.telegram.org/bot<TOKEN>/getUpdates
   ```

4. Find `"chat":{"id":-100xxxxxxxxxx,...}` in the JSON. That number — including the leading `-` — is `TELEGRAM_CHAT_ID`.
   (If `result` is empty, send another message in the group and reload.)

   > Prefer direct messages? Send `/start` to your bot and use your own numeric user id from `getUpdates`.

### 3. Deploy the Worker

You need a free [Cloudflare account](https://dash.cloudflare.com/sign-up) and Node.js 18+.

```bash
cd worker
npx wrangler login
npx wrangler deploy
```

Wrangler uses [`wrangler.toml`](./wrangler.toml) and prints your Worker URL, e.g.
`https://hk-telegram-proxy.<your-subdomain>.workers.dev`.

*(Dashboard alternative: **Workers & Pages → Create → Worker**, paste the contents of `telegram-proxy.js`, deploy.)*

### 4. Set the secrets

```bash
cd worker
npx wrangler secret put TELEGRAM_BOT_TOKEN   # paste the BotFather token
npx wrangler secret put TELEGRAM_CHAT_ID     # paste the chat id, e.g. -1001234567890
```

(Dashboard: Worker → **Settings → Variables and Secrets → Add** → type **Secret**.)

### 5. Connect the website

- **GitHub Pages build:** in the repo go to **Settings → Secrets and variables → Actions → Variables** and add
  `VITE_TELEGRAM_WORKER_URL` = your Worker URL. Re-run the *Deploy to GitHub Pages* workflow.
- **Local dev:** copy `.env.example` to `.env.local` and set `VITE_TELEGRAM_WORKER_URL`, then `npm run dev`.

### 6. Test it

```bash
curl -i -X POST "https://hk-telegram-proxy.<your-subdomain>.workers.dev" \
  -H "Origin: https://hk.myanmardev.com" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "service",
    "name": "Test User",
    "phone": "09786579514",
    "topics": ["Networking"],
    "deliveryMode": "Remote",
    "message": "Test from curl",
    "website_url": ""
  }'
```

Expect `200 {"ok":true}` and a message in your Telegram group. Without the `Origin` header (or with a different one)
the Worker answers `403` — that's the CORS lock working.

## Request format

| Field | Notes |
|---|---|
| `type` | `"service"` or `"booking"` |
| `name`, `phone`, `message` | required |
| `topics` | required, array of strings |
| `email`, `company`, `location`, `service`, `deliveryMode` | optional strings |
| `consultationType`, `preferredDate`, `timeSlot`, `meetingFormat` | used when `type` is `"booking"` |
| `website_url` | honeypot — must be empty |
| `lang` | UI language (`en` / `mm`), informational |

## Changing allowed origins

Edit `ALLOWED_ORIGINS` at the top of [`telegram-proxy.js`](./telegram-proxy.js) (e.g. add
`https://<github-username>.github.io` if you want to test the form from the GitHub Pages URL) and run `npx wrangler deploy` again.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `403 Origin not allowed` | The page's origin isn't in `ALLOWED_ORIGINS`. |
| `500 Server not configured` | A secret is missing — repeat step 4. |
| `502 Could not deliver message` | Wrong chat id, or the bot isn't in the group. Check with `npx wrangler tail`. |
| Browser CORS error | Worker URL typo, or the site is opened from a non-allowed origin (e.g. `127.0.0.1:5173` instead of `localhost:5173`). |
