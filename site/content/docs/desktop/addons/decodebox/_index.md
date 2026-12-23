---
# This page was generated from the add-on.
title: DecodeBox
type: userguide
weight: 1
cascade:
  addon:
    id: decodebox
    version: 0.1.5
---

# OWASP DecodeBox


OWASP DecodeBox native workbench for ZAP. Loads the DecodeBox JavaScript SDK locally inside
ZAP's GraalJS scripting engine to encode, decode, inspect, hash-identify, and auto-detect payloads.

Open **Keyboard Shortcuts** in the DecodeBox toolbar to see the key bindings for your platform.

## Workbench Features

* **Appearance** — Follow ZAP Theme uses the active Swing colors for panels, editors, selections, buttons and status information. Choose DecodeBox Dark or DecodeBox Light for a fixed palette. Changing the add-on theme leaves ZAP settings untouched.
* **Unified Operations Explorer:** Category-grouped searchable list matching names, IDs, aliases, categories, and descriptions dynamically loaded from the active SDK.
* **Automatic Live Analysis (220 ms Debounce):** Automatically runs `DecodeBox.inspect()` and `DecodeBox.identify()` on edits, pastes, and encoding switches, showing layer chains, confidence bars, evidence, defanged indicators, findings, hash identification, alternatives, *Look deeper* , and contextual next-step **Suggestions** (`DecodeBox.hints()`).
* **Auto Bake \& Saved Recipes:** Auto Bake re-runs the active operation or recipe automatically, with an explicit `STALE` badge when disabled and manual **Run** . Recipes can be saved persistently in ZAP configuration or imported/exported using DecodeBox v1 JSON files (`decodebox-recipes.json`).
* **Native Send to DecodeBox Context Menu:** Right-click selected text in Request, Response, Requester, headers, bodies, raw text views, or tables—or pick Request, Request Body, Response, or Response Body in History/Sites—to reopen/focus DecodeBox and inspect automatically inside GraalJS.
* **Line-Numbered Monospace Editors:** Configurable font size, word wrap, byte/line counters, UTF-8/Raw bytes/Hex/Base64 inputs, lossless binary hexdump/Hex/Base64/JSON output views, and safe "To Input".
* **Bundled SDK** — DecodeBox verifies the packaged script with SHA-256 and runs it locally in GraalJS. Startup and processing work offline. To view status, versions, and the checksum, use the Settings gear or **Tools \> Options \> DecodeBox \> Bundled SDK**. SDK updates ship with add-on releases.
