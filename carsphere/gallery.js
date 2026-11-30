"use strict";
// Load first-party illustrations when deployed; no analytics or third-party requests.
for (const el of document.querySelectorAll("img[data-local]")) {
  const path = el.dataset.local;
  if (!/^assets\/[a-z-]+\.webp$/.test(path)) continue;
  el.addEventListener("load", () => {
    el.hidden = false;
    if (el.parentElement.matches("figure")) el.parentElement.hidden = false;
    if (el.closest("#gallery")) { document.getElementById("gallery").hidden = false; document.getElementById("gallery-nav").hidden = false; }
    if (el.closest(".hero-visual")) el.closest(".hero-visual").querySelector(".visual-fallback").hidden = true;
    if (el.closest(".brandmark")) el.closest(".brandmark").querySelector("span").hidden = true;
  }, {once:true});
  el.addEventListener("error", () => { el.hidden = true; }, {once:true});
  el.loading = "eager";
  el.src = path;
}
