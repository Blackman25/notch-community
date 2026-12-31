// SPDX-License-Identifier: GPL-3.0-only
(function () {
  "use strict";
  const { REFERENCE_MM, normalizeScale, pixelsFor } = NotchGauge;
  const byId = (id) => document.getElementById(id);
  const storageKey = "notch-community-display-scale";
  let scale = null;
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored !== null) scale = normalizeScale(Number(stored));
  } catch {}
  if (scale !== null) byId("scale").value = String(scale);
  function reference() {
    byId("reference").style.width = pixelsFor(REFERENCE_MM, Number(byId("scale").value)) + "px";
  }
  function render() {
    reference();
    const mm = Number(byId("length").value);
    byId("amount").textContent = mm.toFixed(1) + " mm";
    byId("status").textContent = scale === null ? "Not calibrated" : "Calibrated";
    byId("length").disabled = scale === null;
    byId("ruler").style.width = (scale === null ? 0 : pixelsFor(mm, scale)) + "px";
    byId("hint").textContent = scale === null
      ? "First save a calibration to enable the gauge."
      : "Recalibrate after changing browser zoom, display or device.";
  }
  byId("scale").addEventListener("input", function () {
    // The previous calibration is no longer valid after a change.
    scale = null;
    try { localStorage.removeItem(storageKey); } catch {}
    render();
  });
  byId("length").addEventListener("input", render);
  byId("save").addEventListener("click", function () {
    scale = normalizeScale(Number(byId("scale").value));
    try { if (scale !== null) localStorage.setItem(storageKey, String(scale)); } catch {}
    render();
  });
  byId("reset").addEventListener("click", function () {
    scale = null;
    byId("scale").value = "6";
    byId("length").value = "30";
    try { localStorage.removeItem(storageKey); } catch {}
    render();
  });
  render();
})();
