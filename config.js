/* Runtime Environment Config (generated from config/env.js + .env) – editable directly after deploy! */
'use strict';
window.APP_ENV = Object.freeze({
  "env": "production",
  "api": {
    "historyUrl": "http://localhost:3726/api/history"
  },
  "storage": {
    "historyKey": "donthuoc_history",
    "prefsKey": "donthuoc_ui_prefs_v1",
    "langKey": "lang"
  },
  "clinical": {
    "maxMeds": 0,
    "maxHistory": 200,
    "defaultDays": 7
  },
  "defaults": {
    "theme": "warm-pine",
    "lang": "vi",
    "layoutMode": "split-left",
    "density": "balanced",
    "sectionOrder": [
      "patient",
      "medication",
      "followup"
    ]
  },
  "features": {
    "showAutoCalc": true,
    "showTimingChips": true,
    "syncThemeToPdf": true,
    "seasonalDecor": true
  }
});
