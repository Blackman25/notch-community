// SPDX-License-Identifier: GPL-3.0-only
// Notch Community: general-purpose display calibration and measurement.
(function (root, make) {
  const api = make();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.NotchGauge = api;
})(typeof globalThis === "object" ? globalThis : this, function () {
  "use strict";
  const REFERENCE_MM = 20;
  function normalizeScale(value) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 2 || value > 12) return null;
    return value;
  }
  function pixelsFor(mm, pxPerMm) {
    if (typeof mm !== "number" || !Number.isFinite(mm) || mm < 0 || normalizeScale(pxPerMm) === null) {
      throw new RangeError("Invalid measurement or display scale");
    }
    return mm * pxPerMm;
  }
  return { REFERENCE_MM, normalizeScale, pixelsFor };
});
