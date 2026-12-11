var Preloader = function (doc, s, PRELOADER) {
  var wrapperDiv = doc[s](PRELOADER);
  function update(phase) {
    if (wrapperDiv.classList.contains("may-the-4th")) {
      const blade = wrapperDiv.getElementsByClassName("ls-blade")[0];
      if (!blade) return;
      blade.classList.add(`ls-blade-phase-${phase}`);
      return;
    }
    const shapesGroup = wrapperDiv.getElementsByClassName("shapes-group")[0];
    if (!shapesGroup) return;
    const clippedLight = wrapperDiv.getElementsByClassName("clipped-light")[0];
    clippedLight && (shapesGroup.classList.add(`shapes-phase-${phase}`), clippedLight.classList.add(`clipped-light-${phase}`));
  }
  function showStatus(message) {
    if (!wrapperDiv) return;
    const status = wrapperDiv.getElementsByClassName("preloader-status")[0];
    if (!status) return;
    const titleEl = status.getElementsByClassName("preloader-status__title")[0];
    titleEl && (titleEl.textContent = message), status.classList.add("is-visible");
  }
  function destroy() {
    wrapperDiv && (wrapperDiv.style.transition = "opacity 200ms ease-out", wrapperDiv.style.opacity = "0", setTimeout(function () {
      const div = wrapperDiv;
      div.parentNode && div.parentNode.removeChild(div), wrapperDiv = null;
    }, 200));
  }
  return {
    update,
    destroy,
    showStatus
  };
}(document, "getElementById", "preloader");