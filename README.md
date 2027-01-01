# Adventure — January 2027

Live app: https://markhallman1-sudo.github.io/Competency-App/

January is a working-month focus, not a deadline. Physical capability comes first: four lifting days, weekday dog walks, brief movement practice and beginning/end-of-month observations. The actual lifting program still needs evaluation.

## January skills

1. Bowline
2. Trucker’s hitch
3. Taut-line hitch
4. Sheet bend
5. Understand the RV’s 12-volt system

The four supplied YouTube videos are linked to their respective lessons. Links are user-selected; their full demonstrations were not inspected. Each lesson has practice, a practical test, notes, resource attachments, Basic/Proficient/Advanced levels and dated history. The active skill stays until completed or deliberately switched. Completing one suggests the next without automatically activating it. Unfinished lessons remain available after January.

The RV lesson covers component identification, manuals, actual charging equipment, 12 V versus 120 V loads and a simple owner-created diagram. It does not assume unknown wiring or prescribe live electrical work.

## Navigation

January, This week, Physical, January skills, Completed, Notes & backup. Library keeps older/custom skills, kit, systems and adventure records available without making them January obligations. The app shows the real current date while retaining the January plan.

## Data and upgrades

IndexedDB saves automatically in the current browser. The database and schema remain compatible with the initial build. The January update adds stable lesson records and monthly fields without replacing older notes, attachments, active skills, plans or test history. Old backups are migrated on import. The browser must remain on the same site origin; data does not sync between devices.

Export a full JSON backup regularly from Notes & backup. Backups include PDF attachments. Import replaces current data after confirmation. Attached PDFs are stored locally, not committed to GitHub. A private Drive link can be used instead. Browser storage is not guaranteed permanent.

## PDFs

Attach a PDF up to 10 MB or add a resource link. Print a skill sheet and choose Save as PDF for a simple handout. Rich transcript/image-based learning handouts can be created in ChatGPT and attached. The app does not extract videos or generate PDFs automatically.

## Hosting and checks

Static HTML with no external runtime dependencies, API keys or analytics. GitHub Pages deploys from main at the repository root. Run `node check.cjs` for logic checks, including old-data migration, exact video links, active-skill carryover, practical completion and queued saves. These checks use a small DOM/storage test double; visual and real-browser persistence checks are separate.

Cross-device syncing, automated quizzes, adaptive review scheduling, image attachments and evaluated workout integration remain future work. Google Sheets/Apps Script are not connected. Publicly writable endpoints or embedded secrets should not be used for private notes.
