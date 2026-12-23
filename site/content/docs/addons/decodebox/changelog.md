---
# This page was automatically generated from the add-on's CHANGELOG.
title: DecodeBox Add-on Changelog
type: changelog
weight: 1
cascade:
  addon:
    id: decodebox
    version: 0.1.5
---

# Changelog
All notable changes to this add-on will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [0.1.5] - 2026-12-23

### Fixed
- Nest DecodeBox help under **ZAP User Guide > Add Ons** using `ZapTocView` and add the DecodeBox help icon.
- Package the Follow ZAP Theme fix from `main` in a clean tagged release (previously only included in the replaced `0.1.4` download).

## [0.1.4] - 2026-12-22

### Changed
- Bundle the official DecodeBox SDK v0.4.0 (API 1.0.0, 504 operations). Preserve binary input when passing operations and recipes to the SDK.

### Fixed
- Use the active ZAP look and feel for Follow ZAP Theme, including editor, selection and control colors. Preserve both fixed DecodeBox themes.
- Package the default JavaHelp set and use the `addon.decodebox` target for Options help and navigation.
- Keep the full short-output note in the layer details and show Suggestions once in the toolbar.
- Align status information, group toolbar controls when space is limited, and use singular and plural labels. Validate edited recipe arguments and preserve quoted strings and toggle formats.
- Match shortcut hints to platform key bindings and localize workbench messages.
- Credit Mohammad Hossein Sadeghian in the original DecodeBox source headers and preserve third-party notices.

## [0.1.3] - 2026-12-14

### Changed
- DecodeBox now bundles the official v0.3.5 SDK. All 504 operations run locally in ZAP’s restricted GraalJS runtime. Startup verifies the script size, SHA-256, API compatibility and catalogue. No SDK download or internet connection is required after installation.
- Settings now show read-only SDK information. The add-on ignores old SDK sources and caches. Future add-on releases will deliver SDK updates.
- Auto Bake takes priority over background inspection. Repeated edits cancel obsolete requests and reuse the current input. Large wrapped lines render in smaller sections. Deleting 262,144 or more characters trims older undo entries while keeping Undo and Redo available.

### Fixed
- Live edits keep the previous detection in place, mark it stale and disable its actions until the new inspection completes. The transient identification banner and its empty row are gone.
- The empty Recipes pane no longer triggers a layout and repaint loop. Double-clicking an operation adds the intended step even when Recent reorders.
- The workbench now restores saved options, including word wrap, when ZAP finishes loading the profile.

### Known limitations
- This is an alpha release. Large operations can still use substantial process memory. The Windows desktop test measured about 93 MiB of idle overhead and a peak of about 1,539 MiB for a 1 MiB input.
- Automatic decoding can interpret a single `=42` as quoted-printable. Select **From Base64** for a single decoding step when the intended result is `user=42`.

## [0.1.2] - 2026-11-30
### Fixed
- Fixed raw HTML rendering when highlighting matches in Operations search results.

## [0.1.1] - 2026-11-30
### Changed
- Restricted the hosted SDK checksum exception to the exact official origin.

## [0.1.0] - 2026-11-30
### Added
- Native **Send to DecodeBox** context menu integration (`DecodeBoxContextMenu`, `DecodeBoxMessageContainerMenu`, `DecodeBoxSelectionExtractor`, `DecodeBoxTransferService`) across Request/Response/Requester editors, headers, bodies, raw text views, tables, and explicit History/Sites request & response choices, automatically reopening/focusing the DecodeBox Work Panel and triggering live analysis.
- Native OWASP DecodeBox design system (`DecodeBoxTheme`, `DecodeBoxTypography`, vector `DecodeBoxIcons`) porting exact Light and Dark CSS tokens, line-numbered monospace editors, and the accent status bar, with Follow ZAP / Dark / Light switching isolated from ZAP's global L&F.
- Automatic live inspection & multilayer detection (`DecodeBox.inspect()`, `DecodeBox.identify()`, 220 ms debounce, bounded single-slot latest-wins coalescing, Look deeper, confidence bars, evidence chips, findings, and defanged indicators) paired with contextual next-step **Suggestions** (`DecodeBox.hints()`).
- Auto Bake mode (enabled by default) with stale output badge when disabled and manual execution via **Run**.
- Unified Explorer-style searchable, category-grouped Operations selector and multi-step Recipe workspace (with a sidebar toggle) with saved recipes persistence and upstream-compatible v1 JSON export/import (`decodebox-recipes.json`).
- Tagged release GitHub Actions workflow packaging and attaching the `.zap` add-on artifact.

### Fixed
- Resolved ZAP internationalization prefix mismatch causing `!decodebox.*!` message keys to appear.
- Improved disabled button contrast (including `Save Current` in Saved Recipes and disabled toolbar buttons) across Dark and Light themes.
- Fixed Settings horizontal scrolling, clipped labels, and oversized dialog dimensions with a tabbed layout.
- Kept SDK initialization off the Swing event thread and coalesced Explorer selection preference saves.

[0.1.5]: https://github.com/m4sh-wacker/DecodeBox-ZAP-Addon/compare/v0.1.4...v0.1.5
[0.1.4]: https://github.com/m4sh-wacker/DecodeBox-ZAP-Addon/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/m4sh-wacker/DecodeBox-ZAP-Addon/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/m4sh-wacker/DecodeBox-ZAP-Addon/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/m4sh-wacker/DecodeBox-ZAP-Addon/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/m4sh-wacker/DecodeBox-ZAP-Addon/releases/tag/v0.1.0
