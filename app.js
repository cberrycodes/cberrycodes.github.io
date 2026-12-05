// Points each app's download button at its newest published build.
// Buttons say which app they are for with data-apk="<tag prefix>|<file name>" (an .apk or a Windows .exe), e.g.
// data-apk="weekend-todo-build-|weekend-todo.apk" matches releases tagged weekend-todo-build-N.
// If anything goes wrong (offline, rate limit) a button keeps its fallback: the releases page.
(function () {
  var links = document.querySelectorAll("[data-apk]");
  if (!links.length || !window.fetch) return;
  fetch("https://api.github.com/repos/cberrycodes/cberrycodes.github.io/releases?per_page=50")
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (releases) {
      links.forEach(function (link) {
        var parts = link.getAttribute("data-apk").split("|"), prefix = parts[0], file = parts[1];
        var best = null, bestN = -1;
        (releases || []).forEach(function (rel) {
          var tag = rel.tag_name || "";
          if (tag.indexOf(prefix) !== 0 || rel.draft || rel.prerelease) return;
          var n = parseInt(tag.slice(prefix.length), 10);
          if (isNaN(n) || String(n) !== tag.slice(prefix.length)) return;
          var asset = (rel.assets || []).filter(function (a) { return a.name === file; })[0];
          if (asset && n > bestN) { best = asset.browser_download_url; bestN = n; }
        });
        if (best) link.href = best;
        else if (releases && releases.length) {
          // The app hasn't published a build to this site yet.
          link.removeAttribute("href");
          link.textContent = "Download coming soon";
          link.style.opacity = "0.55";
        }
      });
    })
    .catch(function () {});
})();
