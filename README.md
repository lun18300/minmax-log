# Min-Max Phase 2 log

A workout log for Jeff Nippard's *Min-Max Phase 2: Peak Physique* program. It runs in the phone's browser, installs to the home screen like an app, and works offline at the gym. There is no server and no account: your log is stored on the device.

## What it does

- **Follows the program.** Both the 4-day (Upper, Lower, Push, Pull) and 5-day (adds Arms) versions are built in, all 12 weeks. Each exercise shows its warm-up sets, working sets, rep range, rest time, substitutions, coaching notes and a link to the demo video.
- **Shows the effort target for every set.** A small meter marks each set's reps-in-reserve target, so the intro week (week 1) and deload week (week 7) look different from the failure weeks.
- **Remembers last time.** Each exercise shows what you lifted last time, pre-fills it as a hint in the input boxes, and has a "Use last loads" button.
- **Tells you when to add weight.** When every working set reached the top of the rep range last time, it says so. This is the program's progression rule.
- **Explains block 2 techniques.** From week 8 the last-set technique (Myo-reps, drop sets or a weighted static hold) appears on the exercises that use it, with a one-line explanation.
- **Tracks progress per lift.** The Progress tab lists every lift with its full history and a trend line of Set 1 load, the set the program uses as its benchmark.

## How progress is tracked

A *lift* is an exercise plus its rep target, for example "Pec Deck, 10–12 reps". Each lift keeps its own history. That keeps these apart:

- the heavy sets and the 20-rep set of the same machine on the same day;
- the programmed exercise and a substitution, such as Pec Deck and DB Flye.

If you pick a substitution, it stays selected for that exercise slot the next time you train that day.

"Last time" means the most recent *earlier* workout, by date, that logged the same lift. Looking back at an old week therefore shows what came before it, not your latest numbers.

## Install

### 1. Publish on GitHub Pages

1. Create a repository, for example `minmax-log`.
2. Upload every file in this folder to the repository root: **Add file → Upload files**. Upload the files themselves, not the folder that contains them.
3. Go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, then click **Save**.
4. After a minute or two the app is live at `https://<your-username>.github.io/<repository-name>/`.

### 2. Add it to your phone

- **iPhone:** open the URL in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** open the URL in Chrome, tap **⋮**, then **Add to Home screen** or **Install app**.

Open it once with a connection so it can save itself for offline use. On first launch, choose 4 or 5 days a week and kg or lb. You can change either later in **Settings**.

## Your data

The log is saved in the browser on the device you use. It does not sync between devices.

- **Back up regularly.** Use **Settings → Download backup**. Clearing your browser data or losing the phone deletes the log, and the backup file is the only copy.
- **Moving to a new phone.** Install the app there, then use **Settings → Restore backup**. Restoring replaces the log on that device, after asking you to confirm.
- **iPhone storage is per app.** The home-screen app keeps its own storage, separate from Safari tabs. Always log through the home-screen icon, or your entries will be split between the two.
- **Spreadsheet export.** **Settings → Export CSV** downloads every logged set, one row per set, for analysis in a spreadsheet.

Each workout records the weight unit it was logged in. Switching between kg and lb applies to new workouts only and never changes old entries; the Progress trend lines convert between units for display.

## Privacy

On a free GitHub account the site is public. Even with a private repository on GitHub Pro, the website itself stays public; only GitHub Enterprise Cloud can restrict who opens a Pages site.

The site asks search engines not to index it (`robots.txt` and a `noindex` tag), but anyone with the URL can still open it. Because the app contains the paid program's content, don't share the link.

For a site only you can open, host the same files on Cloudflare Pages and put Cloudflare Access in front of it. The files need no changes.

## Updating

- **App changes.** Upload the new `index.html`. The app loads the new version the next time it opens with a connection.
- **Icon or manifest changes.** After replacing `manifest.webmanifest` or the icons, change the `CACHE` name at the top of `sw.js` (for example `minmax-phase2-v2`), so phones stop using the old copies.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app, including the program data |
| `sw.js` | Service worker: offline support and caching |
| `manifest.webmanifest` | Name, icon and colours used when installed to the home screen |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |
| `robots.txt` | Asks search engines not to index the site |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are, with no Jekyll build |

## Limitations

- One run through the 12 weeks. To run the program a second time, download a backup to keep the first run, then clear this site's data in your browser settings and start again.
- No sync between devices. That would need a backend and a login.
- No rest timer, and past workouts are edited in place rather than through a separate history editor.

*Program content © Jeff Nippard. This app is a personal training log and is not affiliated with or endorsed by him.*
