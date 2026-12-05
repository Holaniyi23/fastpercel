# Google Apps Script Setup (no server)

The FastPercel site is a static Vite + React app. Forms post JSON to a Google
Apps Script Web App that saves to Google Sheets, stores resumes in Google Drive,
and emails through Gmail. No Express server, no database, no SMTP.

## 1. Create a dedicated Gmail account
Use a dedicated Google account for recruiting (e.g. `fastpercel.hr@gmail.com`).
This account owns the Sheet, the Drive folder and sends the emails.

## 2. Create the Google Sheet
1. Create a new Google Sheet.
2. Copy its ID from the URL: `https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`.
3. The script creates the `Applications`, `Quotes` and `Contacts` tabs (with
   headers) automatically on first submission.

## 3. Create a private Drive folder for resumes
1. In the same Google account, create a new Drive folder (e.g. `FastPercel Resumes`).
2. Keep it **private** — do not share it publicly.
3. Copy the folder ID from the URL: `https://drive.google.com/drive/folders/<DRIVE_FOLDER_ID>`.

## 4. Add the Apps Script
1. Open the Sheet → **Extensions → Apps Script**.
2. Delete any starter code and paste the contents of
   [`docs/apps-script/Code.gs`](apps-script/Code.gs).
3. Save.

## 5. Set Script Properties (secrets)
In the Apps Script editor: **Project Settings → Script Properties → Add script
property**. Add:

| Property | Value |
| --- | --- |
| `HR_EMAIL` | Where notifications go (e.g. `hr@fastpercel.com`) |
| `SHEET_ID` | The Sheet ID from step 2 |
| `DRIVE_FOLDER_ID` | The Drive folder ID from step 3 |
| `TURNSTILE_SECRET` | Cloudflare Turnstile **secret** key |

Never put these in the front end or in code.

## 6. Deploy as a Web App
1. **Deploy → New deployment → Web app**.
2. **Execute as:** Me.
3. **Who has access:** Anyone.
4. Deploy and **copy the Web app URL** (ends with `/exec`).

> After pasting updated `Code.gs`, you must create a **new version**: **Deploy → Manage
> deployments → Edit (pencil) → Version: New version → Deploy**. The `/exec` URL
> stays the same.

## 7. Configure the front end
Create a `.env` (see `.env.example`) with:

```
VITE_APPS_SCRIPT_URL=<the /exec URL from step 6>
VITE_TURNSTILE_SITE_KEY=<Cloudflare Turnstile site key>
```

> Every `VITE_` value is **public** and shipped to the browser. Only the
> Turnstile **secret** and other credentials live in Script Properties.

## 8. Cloudflare Turnstile
1. Cloudflare dashboard → Turnstile → add a site with your domain.
2. Copy the **site key** into `VITE_TURNSTILE_SITE_KEY`.
3. Copy the **secret key** into Script Properties as `TURNSTILE_SECRET`.

## Redeploying after edits
After changing `Code.gs`, create a **new version**: **Deploy → Manage
deployments → Edit (pencil) → Version: New version → Deploy**. The `/exec` URL
stays the same.

## Notes
- All sheet writes are wrapped in `LockService` to avoid concurrent write errors.
- Cells starting with `= + - @` are prefixed with `'` to prevent formula injection.
- Duplicate applications (same email + position within 30 days) are rejected.
- Resumes are saved with randomized filenames in the private folder; the sheet
  stores only the link.
- If email sending fails, the submission still succeeds (emails are best-effort).