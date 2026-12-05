# FastPercel Website

Static marketing and recruiting website for **FastPercel**, a USA-based logistics
company (parcel, freight, last-mile and fulfillment). Deploys as a **static Vite +
React app on Vercel**. There is **no backend server**: forms post to a **Google
Apps Script Web App** that saves to Google Sheets, stores resumes in Google Drive,
and sends email through Gmail.

> **Content note:** The original content document was not provided. Copy was
> authored from the build prompt and captured in
> [`docs/site-content.md`](docs/site-content.md). Every `[square-bracketed]` value
> is a placeholder centralized in
> [`src/constants/siteConfig.ts`](src/constants/siteConfig.ts).

## Tech stack

- **Front end:** React 18 + TypeScript + Vite, React Router, TypeScript style
  files (design tokens in `src/theme/tokens.ts`). No heavy UI libraries.
- **Backend:** Google Apps Script (see [`docs/apps-script/Code.gs`](docs/apps-script/Code.gs))
  — Sheets + Drive + Gmail. No Express, no database, no SMTP.
- **Forms:** Cloudflare Turnstile for spam protection; JSON sent as `text/plain`
  to avoid CORS preflight.

## Quick start

Requires **Node.js 18+**.

```bash
npm install
cp .env.example .env   # set VITE_APPS_SCRIPT_URL and VITE_TURNSTILE_SITE_KEY
npm run dev            # http://localhost:5173
```

Forms will not submit until the two env vars and the Apps Script deployment are set
(see [`docs/GOOGLE_SETUP.md`](docs/GOOGLE_SETUP.md)).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Vite dev server. |
| `npm run build` | Typecheck + build to `dist/`. |
| `npm run preview` | Preview the production build. |
| `npm run typecheck` | Typecheck. |
| `npm run lint` | ESLint (zero warnings allowed). |
| `npm test` | Vitest tests. |

## Environment variables (all public)

Every `VITE_` value is **public** and shipped to the browser. Never put secrets here.

- `VITE_APPS_SCRIPT_URL` — the Apps Script Web App `/exec` URL.
- `VITE_TURNSTILE_SITE_KEY` — Cloudflare Turnstile **site** key.

Secrets (Turnstile **secret**, `HR_EMAIL`, `SHEET_ID`, `DRIVE_FOLDER_ID`) live in
the Apps Script **Script Properties**, never in the front end.

## Folder structure

```
docs/
  apps-script/Code.gs     # Google Apps Script backend
  GOOGLE_SETUP.md         # step-by-step setup
  site-content.md         # copy source of truth
src/
  components/
    admin/                # (removed)
    careers/              # position card, application form, notices
    common/               # Button, Header, Footer, Layout, Seo, Turnstile, Toast, etc.
    faq/                  # accordion
    forms/                # Quote + Contact forms
    home/                 # home page sections
  constants/              # siteConfig, positions, rateTable, navigation, seo, usStates
  hooks/                  # useScrollToTop, useSessionDraft, useReveal
  pages/                  # one component per route
  services/formService.ts # Apps Script client (base64, timeout, retry)
  styles/                 # global.css + components/*.styles.ts + pages/*.styles.ts
  theme/                  # design tokens
  utils/                  # validation, format
tests/                    # vitest
vercel.json               # SPA rewrite only
```

## Editing content and positions

- **Site copy / placeholders:** `src/constants/siteConfig.ts` and `docs/site-content.md`.
- **Open positions:** `src/constants/positions.ts` (duties verbatim; employment
  type/location/requirements/benefits are placeholders for HR).
- **Rate table:** `src/constants/rateTable.ts` (illustrative estimate only).

## How forms work

1. The browser validates input (zod-style checks + Turnstile token).
2. Resumes are converted to base64 in the browser (type + 5 MB size checked).
3. `formService` POSTs JSON as `text/plain` to `VITE_APPS_SCRIPT_URL` (45s timeout,
   one automatic retry on network failure only).
4. Apps Script verifies Turnstile, saves the resume to a private Drive folder,
   appends a row to the Sheet (with `LockService`), and emails HR + applicant.
5. The app redirects to the success page with the returned reference ID.

## Deployment (Vercel)

1. Push the repo to GitHub/GitLab and import it into Vercel.
2. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
3. Add env vars `VITE_APPS_SCRIPT_URL` and `VITE_TURNSTILE_SITE_KEY`.
4. `vercel.json` provides the SPA rewrite so client routes work on refresh.

## Deployment (Hostinger / Apache / LiteSpeed)

Hostinger shared hosting runs Apache/LiteSpeed, so the SPA needs an `.htaccess`
rewrite to serve `index.html` for client routes (e.g. `/careers`, `/track`,
`/careers/apply`) when visited directly or refreshed.

1. Build locally:
   ```bash
   npm install
   cp .env.example .env   # set VITE_APPS_SCRIPT_URL and VITE_TURNSTILE_SITE_KEY
   npm run build
   ```
2. Confirm `dist/.htaccess` exists (Vite copies `public/.htaccess` into `dist/`).
3. Upload the **contents of `dist/`** (not the `dist` folder itself) into
   `public_html/` on Hostinger.
4. Make sure hidden files are included — `.htaccess` is dot-prefixed and some
   FTP clients skip it by default. Enable "show hidden files" in your FTP client
   or File Manager before uploading.
5. In Hostinger, set the document root to `public_html/` and ensure the domain
   points there (e.g. `www.fastpercel.com`).
6. Clear Hostinger's cache (and any CDN / browser cache) after uploading so the
   latest `index.html` is served.
7. Add the same env vars (`VITE_APPS_SCRIPT_URL`, `VITE_TURNSTILE_SITE_KEY`)
   — these are baked in at build time, so rebuild and re-upload after changing
   them.

The `.htaccess` in `public/` also:
- Forces HTTPS.
- Redirects non-www → `www.fastpercel.com` (canonical, matching `sitemap.xml`).
- Enables gzip/brotli compression.
- Sets 1-year cache headers for hashed assets under `/assets/`.
- Sets `no-cache` on `index.html` so new deployments appear immediately.

## Security notes

- Turnstile verification is enforced server-side in Apps Script.
- All sheet writes are serialized with `LockService`.
- Cells beginning with `= + - @` are prefixed with `'` (formula-injection guard).
- Duplicate applications (same email + position within 30 days) are rejected.
- Resumes are stored with randomized names in a **private** Drive folder.
- No stack traces are returned to the client.

## Remaining items to supply / configure manually

- Deploy the Apps Script and set Script Properties (`HR_EMAIL`, `SHEET_ID`,
  `DRIVE_FOLDER_ID`, `TURNSTILE_SECRET`).
- Set `VITE_APPS_SCRIPT_URL` and `VITE_TURNSTILE_SITE_KEY`.
- Real contact details, USDOT/MC, hours, domain; stats/testimonials; logo.
- Legal review of Terms, Privacy, Shipping Policy and EEO statement.
- Confirm employment type, location and pay for every career listing.

## Updating pay ranges

All pay data lives in **`src/constants/positions.ts`** (`payUnit`, `pay`,
`paySource` per position). To change ranges:

1. Edit the `pay` map for the affected position(s).
2. Set `paySource` to `'market'` or `'estimate'` accordingly.
3. Rebuild (`npm run build`) and redeploy.

Pay display can be switched off globally with `SITE_CONFIG.showPay` in
**`src/constants/siteConfig.ts`** — set it to `false` to hide all pay ranges
without removing the data.

The ranges are benchmarks (BLS May 2025 medians and similar sources) and must
be reviewed by HR and legal before publishing. Several US states require pay
ranges in job postings — always show ranges, never exact salary promises.

## Assumptions

- Copy authored from the prompt (no content doc supplied).
- Static SPA with client-side routing; Vercel handles the rewrite.
- Estimates are illustrative only; no live rate engine.
- Resumes and data are processed via Google Workspace (Sheets/Drive/Gmail).