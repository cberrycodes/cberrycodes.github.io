# Chris's apps website

Public home page, app pages and privacy policy for the family apps (Recipe Box, Weekend
Todo, Life Log, Trainbook, Trill, Creek & Contour, Boreal, Obsidian and Sunrise). The privacy policy (Recipe Box, Weekend Todo, Life Log, Trainbook) is required by Google before the apps' Google sign-in can be
published. Served by GitHub Pages at https://cberrycodes.github.io/.

- `index.html`: the Download buttons. Recipe Box uses the `releases/latest` link; the others carry
  `data-apk="<tag prefix>|<file>"` and `app.js` points them at the newest matching release
  (`weekend-todo-build-N` / `weekend-todo.apk`, `daily-logging-build-N` / `daily-logging.apk`,
  `trainbook-build-N` / `trainbook.apk`, `trill-build-N` / `trill.apk`, `creek-contour-build-N` / `creek-contour.apk`, `boreal-build-N` / `boreal.apk`,
  `sunrise-build-N` / `sunrise.apk`,
  `obsidian-build-N` / `obsidian-setup.exe` and `obsidian-vault.apk`; the Obsidian app also updates itself from these releases). A button with no build yet says "Download coming soon".
- App builds are published here as GitHub releases by each app's Actions workflow
  (`android-build-N` for Recipe Box, `weekend-todo-build-N` for Weekend Todo,
  `daily-logging-build-N` for Life Log, `trainbook-build-N` for Trainbook, plus Trill, Creek & Contour, Boreal, Sunrise and Obsidian (Windows and Android)
  from their own repos, each needing the SITE_PUBLISH_TOKEN secret; only Recipe Box's builds
  are marked "latest").

A copy of these files lives in the private recipe-box repo under `docs/site/`.
