# Chris's apps website

Public home page, app pages and privacy policy for the family apps (Recipe Box and Weekend
Todo). The privacy policy is required by Google before the apps' Google sign-in can be
published. Served by GitHub Pages at https://cberrycodes.github.io/.

- `index.html`: both Download buttons. Recipe Box uses the `releases/latest` link; Weekend Todo's
  link is filled in by `app.js` from the newest `weekend-todo-build-N` release.
- App builds are published here as GitHub releases by each app's Actions workflow
  (`android-build-N` for Recipe Box, `weekend-todo-build-N` for Weekend Todo).

A copy of these files lives in the private recipe-box repo under `docs/site/`.
