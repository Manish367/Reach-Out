# Reachout: cold emails to India's startups

Add your background (PDF, Word or text CV), get founders at 48 Indian startups ranked by what you share, edit a personal email for each, test-send it to yourself, and track what happens. Meeting plans include a saved date and local time, duration, location or call link, agenda, private notes, completion tracking, a copyable prep brief, and a copy-only invite that can be manually sent after you verify the recipient.

## What is in this repo
- `index.html` the page shell and ordered script loading (no build step)
- `styles.css` shared app and responsive styles
- `js/data.js` founder and startup seed data
- `js/core.js` profile extraction, matching, state, and navigation helpers
- `js/landing.js` landing page, animations, and map
- `js/auth.js` demo sign-in and consent screens
- `js/profile.js` profile and People views
- `js/common.js` shared copy, follow-up, and pipeline helpers
- `js/meetings.js` meeting planner and copy-only invite
- `js/drafts.js` email draft editing and test-send actions
- `js/pipeline.js` pipeline board and stage transitions
- `js/app.js` app rendering and startup
- `send.js` optional Node mail handler for bulk **test** sends to your own inbox
- `startups.csv` and `startups.json` startup reference data
- `mx_check.py` checks whether startup domains have mail records; `mx_results.csv` stores its output
- `package.json` dependency for the optional mail handler

## Run locally on Windows

The browser app has no build step and does not need `npm install`. From PowerShell:

```powershell
cd D:\Reach-Out
py -m http.server 3000
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. Leave PowerShell running while you use the app; press `Ctrl+C` there to stop the server. If `py` is not available, use `python -m http.server 3000`.

The Python server only serves the browser files; it does not run the optional `send.js` mail handler or provide the `/api/send` route. Bulk test sending requires exposing that handler at `/api/send` in a serverless deployment and configuring the `GMAIL_USER` and `GMAIL_APP_PASSWORD` environment variables. Use a Google App Password, and never commit real credentials.

## Database
The app's current seed data is in `js/data.js`. `startups.csv` and `startups.json` are reference data files. Verification tiers: **A** founders named in the cited article, **B** startup listed in the cited article but founders from public record, **C** well-known company, source is the company site. Schools are filled only where confident. Email addresses are **pattern guesses, not verified**. Sources: LinkedIn Top Startups India 2026 (via Business Today) and Failory's Top 100 India Startups to Watch 2026.

## Safety
The app never emails founders. Test sends go to your own address only, labelled [TEST]. Meeting invites are only copied; you review the recipient and send them yourself outside the app.

## Known limits
Sign-in is a demo. Matching uses rules, not a model. Scanned PDFs cannot be read. Session data lives in your browser only.
