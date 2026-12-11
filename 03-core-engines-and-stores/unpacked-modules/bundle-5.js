var OrionCreationLoader = function () {
  var e,
    o,
    r = "var(--colors-loading-text)",
    n = "var(--colors-loading-bg-track)",
    t = `color: ${r}; font-size: 14px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`,
    i = ".inspired-spinner{width:80px;height:80px}.inner-spinner{transform-origin:center;animation:orion-spin 1.6s linear infinite}.spinner-core{transform-origin:center;animation:orion-pulse 3s ease-in-out infinite}@keyframes orion-spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes orion-pulse{0%{transform:scale(1)}25%{transform:scale(1.1)}50%{transform:scale(1.04)}100%{transform:scale(1)}}",
    s = "M15 24.75V23.25C19.5563 23.25 23.25 19.5563 23.25 15H24.75C24.75 19.5563 28.4437 23.25 33 23.25V24.75C28.4437 24.75 24.75 28.4437 24.75 33H23.25C23.25 28.4437 19.5563 24.75 15 24.75ZM24 29.2434C24.9878 26.8796 26.8796 24.9878 29.2434 24C26.8796 23.0122 24.9878 21.1204 24 18.7566C23.0122 21.1204 21.1204 23.0122 18.7566 24C21.1204 24.9878 23.0122 26.8796 24 29.2434Z";
  if (!(e = new URLSearchParams(window.location.search)).has("prompt") || "webApps" !== e.get("workflow")) return null;
  (o = document.getElementById("preloader")) && (o.style.display = "none");
  var a = document.createElement("div");
  return a.id = "orion-creation-loader", a.style.cssText = "position: fixed; top: 0px; left: 0; width: 100%; height: 100vh; background-color: var(--colors-loading-bg-1); z-index: 10000; display: flex; flex-direction: column; align-items: center; gap: 24px; padding-top: 128px;", a.innerHTML = '<svg class="inspired-spinner" viewBox="0 0 48 48" width="80" height="80"><defs><linearGradient id="spinnerGradient" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#FF48FF"><animate attributeName="stop-color" values="#FF48FF;#59FFFF;#FF48FF" dur="4s" repeatCount="indefinite" /></stop><stop offset="100%" stop-color="#59FFFF"><animate attributeName="stop-color" values="#59FFFF;#FF48FF;#59FFFF" dur="4s" repeatCount="indefinite" /></stop></linearGradient></defs><circle class="spinner-border" cx="24" cy="24" r="23" fill="none" stroke="' + n + '" stroke-opacity="0.13" stroke-width="2" /><circle class="inner-spinner" cx="24" cy="24" r="23" fill="none" stroke="url(#spinnerGradient)" stroke-opacity="1" stroke-width="2" stroke-dasharray="36, 145" stroke-dashoffset="0" /><path class="spinner-core" fill="' + r + '" fill-rule="evenodd" clip-rule="evenodd" d="' + s + '" /><style>' + i + "</style></svg>" + `<div style="${t}">Creating app...</div>`, document.body.appendChild(a), {
    destroy: function () {
      a && a.parentNode && (a.style.transition = "opacity 200ms ease-out", a.style.opacity = "0", setTimeout(function () {
        a.parentNode && a.parentNode.removeChild(a);
      }, 200));
    }
  };
}();