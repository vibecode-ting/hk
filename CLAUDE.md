# HK Tech Website

**Hack N Klick Tech** — Tech agency based in Yangon, Myanmar. Hardware, infrastructure, telecom, software, and field services.

## Project Structure

- **Framework**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS
- **i18n**: Dual language (English + Burmese/Myanmar)
- **Deployment**: GitHub Pages (hk.myanmardev.com)
- **Form Backend**: Cloudflare Worker proxy → Telegram Bot API

## Key Files

- `src/components/` — React components (Hero, Services, ContactForm, etc.)
- `src/i18n/` — Translation files (en.json, mm.json)
- `src/data/` — Static data (services, team, form options)
- `worker/` — Cloudflare Worker for Telegram notifications (DO NOT DELETE)
- `.github/workflows/deploy.yml` — GitHub Actions deployment

## Design System

### Colors
- **Accent**: `#285ee6` (blue)
- **Accent-2**: `#0291ED` (lighter blue for graphite console)
- **Graphite background**: `#010E24` (dark blue-black for console)
- **Gold/Yellow**: `#EEC464` (brand HK logo color)

### Typography
- **Display/Headings**: Familjen Grotesk (500, 600)
- **Body**: IBM Plex Sans (400, 500)
- **Burmese**: Noto Sans Myanmar (400, 500, 600, 700)
- **Monospace**: JetBrains Mono (400, 500) for console

### Components
- **Hero**: Animated engineering console with live code execution simulation (network.yml, deploy.ts, sip-pbx.conf rotating)
- **Services**: Filterable grid with categories (hardware, infrastructure, telecom, software, field)
- **ContactForm**: Two tabs (Service Request / Book Demo), simplified with collapsible "More details" section
- **Engagement**: 4 delivery modes (door-to-door, SLA, turnkey, consulting)

## Contact Form Flow

1. User fills form → frontend validates
2. POST to Cloudflare Worker (`VITE_TELEGRAM_WORKER_URL`)
3. Worker validates + forwards to Telegram Bot API
4. Team receives formatted message in Telegram group
5. Success: show confirmation with contact info
6. Failure: show fallback (mailto link, copy summary button)

**Required fields**: name, phone, topics (multi-select), delivery mode, message

**Optional fields** (collapsed by default): email, company, location

**Booking tab adds**: consultation type, date, time slot, meeting format

## Deployment

Push to `main` → GitHub Actions builds + deploys to GitHub Pages → Telegram notification with commit details

Notification includes: commit hash, author, message, changed files, diff stats

## Logo & Branding

- `public/logo.png` — 1254×1254 main HK brand logo (gold "HK" on dark blue)
- `public/favicon.svg` — Current favicon (300KB, needs optimization)
- `public/HACK N KLICK Tech Brand Board.png` — Brand reference (1.8MB)
- `public/HACK N KLICK Tech Brand Guide.png` — Brand guide (1.8MB)

**Action needed**: Optimize favicon.svg (currently 805 lines, too large)

## Code Style

- **Lazy senior dev**: Stdlib first, shortest working diff, no premature abstractions
- **Ponytail comments**: Mark deliberate simplifications with upgrade path
- **Security**: Validate at boundaries, honeypot field in forms, CORS in worker
- **Accessibility**: Semantic HTML, ARIA labels, keyboard nav, focus management

## i18n Notes

- All user-facing strings in `src/i18n/*.json`
- Translation keys use dot notation: `hero.title`, `services.items.networking.title`
- Form options (topics, modes, etc.) mapped via helper functions in `src/data/formOptions.ts`
- System defaults to Burmese (`my`), toggles to English (`en`)

## Environment Variables

- `VITE_TELEGRAM_WORKER_URL` — Cloudflare Worker endpoint (required for form submission)
- `VITE_BASE` — Base path (auto-detected by deploy workflow based on custom domain)

## Dependencies

Keep minimal. Current stack:
- `react` + `react-dom`
- `lucide-react` (icons only, no icon libraries)
- `tailwindcss` + `autoprefixer` + `postcss`
- `vite` + `@vitejs/plugin-react`
- `typescript`

No state management libraries (Context API sufficient). No routing (single page). No animation libraries (CSS + React state).

## Testing

No test framework yet. Manual verification:
1. Build: `npm run build`
2. Preview: `npm run preview`
3. Test form flow with live worker URL
4. Check both languages
5. Verify responsive breakpoints (sm, lg)

## Performance

- Fonts preloaded via Google Fonts
- Base CSS uses Tailwind utilities
- No client-side routing = instant load
- Form validation client-side before network request
- Worker enforces body size limit (20KB)

## Security

- **Honeypot**: `website_url` field (hidden, bots fill it)
- **CORS**: Worker restricts origins to production domain + localhost
- **Rate limiting**: Not implemented (rely on Cloudflare)
- **Secrets**: Bot token + chat ID stored as GitHub Secrets, never in frontend

## Known Issues

- Favicon 300KB (needs optimization)
- No error boundary (add if React errors occur)
- Form doesn't retry failed submissions (fallback shown instead)

## Future Enhancements

- Add simple analytics (privacy-friendly)
- Compress images in `public/` (brand guide PNGs are 1.8MB each)
- Add service worker for offline form draft persistence
- Consider adding testimonials/case studies section
