# Adventure — initial build

## Open and host

Upload `index.html` to the root of a GitHub repository. Enable GitHub Pages in Settings → Pages using the branch and root folder containing the file. Open the resulting Pages address. Use the same address each time so browser storage stays associated with the app.

The app has no external dependencies, analytics, API keys, or server requirements. It can also be served by any local static server. Open on a modern browser; HTTPS or localhost is recommended.

## Saving

Notes save automatically in IndexedDB in the current browser and origin. The save indicator reports success or failure. Data does not sync across devices. Export a backup from Notes & backup regularly, especially before moving the app, clearing browser storage or importing. Backups include attached PDFs. Import requires confirmation and replaces existing data. Browser storage is not guaranteed permanent.

## Included

Today dashboard; editable date-specific weekly plans; four lifting days and weekday walks; physical notes and program placeholder; three starter skills; custom skills; persistent active skill; editable lesson, practice and practical test; Basic/Proficient/Advanced levels; completion and practice history; optional review dates; completed library; resource links and local PDF attachments; printable skill sheets; editable kit, systems and adventure records; project notebook; full JSON backup and restore.

Daily suggestions are simple rules based on the active skill and review dates. They are not AI-generated or adapted to weather. Unstarted categories are an outline. Only three starter lessons contain initial instruction. The strength program has not been evaluated: actual exercises, sets and reps are still needed.

## PDFs and video

Attach a PDF up to 10 MB to a skill, or paste a private Google Drive link. Uploaded PDFs are local browser data, not uploaded to GitHub. Links open in a separate tab; Drive sharing controls still apply. The print button opens the browser print dialog for a learning sheet; choose Save as PDF. Share transcripts and permitted images in ChatGPT to create richer handouts, then attach them. This app does not extract videos, generate handouts automatically, or run quizzes yet. Practical tests and practice history work now.

## Future Google integration

GitHub Pages hosts static files; it cannot store private notes itself. Google Sheets plus Apps Script and Drive can provide cross-device persistence, but are not connected in this initial build. A GitHub-hosted client needs an explicitly designed authentication and communication flow; `google.script.run` only exists in Apps Script HTML-service pages, so pasting a script URL into this app is not enough. Do not deploy a publicly writable sheet endpoint or put credentials in this public HTML.

A future version can either use an authenticated backend from GitHub Pages or embed a private Apps Script app. Keep single-device use plus backups for the first review. No cloud deployment or Google resource changes have been performed.

## Limits

No multi-device sync, automatic scheduling, automated knowledge tests, image uploads or live workout integration. Practical completion is self-recorded and does not confer a qualification. Edit record notes freely; title/type editing and deleting records are deferred. Browser print layouts vary.
