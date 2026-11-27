// Points the Weekend Todo download button at the newest published build.
// If anything goes wrong (offline, rate limit) the button keeps its fallback: the releases page.
(function () {
  var links = document.querySelectorAll("[data-weekend-todo-apk]");
  if (!links.length || !window.fetch) return;
  fetch("https://api.github.com/repos/cberrycodes/cberrycodes.github.io/releases?per_page=30")
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (releases) {
      var best = null, bestN = -1;
      (releases || []).forEach(function (rel) {
        var m = /^weekend-todo-build-(\d+)$/.exec(rel.tag_name || "");
        if (!m || rel.draft || rel.prerelease) return;
        var n = parseInt(m[1], 10);
        var asset = (rel.assets || []).filter(function (a) { return a.name === "weekend-todo.apk"; })[0];
        if (asset && n > bestN) { best = asset.browser_download_url; bestN = n; }
      });
      if (best) links.forEach(function (a) { a.href = best; });
    })
    .catch(function () {});
})();
