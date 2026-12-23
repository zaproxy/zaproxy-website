---
# This page was automatically generated from the add-on's CHANGELOG.
title: OWASP PTK Add-on Changelog
type: changelog
weight: 1
cascade:
  addon:
    id: ptk
    version: 0.13.0
---

# Changelog
All notable changes to this add-on will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## 0.13.0 - 2026-12-23
### Changed
- The PTK active scan rule (230000) has the superset of the scan policy tags of the PTK DAST and IAST rules,
  as it needs to be in a policy for any of them to be run.
- The PTK SAST alerts have the passive source, so that they are treated like other passive alerts
  (e.g. by the Automation Framework passiveScan-wait alert tests).

### Fixed
- PTK alerts without a captured message are raised on the matching message in the Sites tree,
  previously a copy of that message was stored for each alert, with the active scan history type.
- PTK alerts with an input vector longer than 256 characters, or a parameter or attack longer than 32768 characters,
  were not stored (the database rejected them), which could also leave the browser waiting several minutes to close.
- Browsers launched by ZAP without the PTK browser extension (e.g. if it is disabled in the Selenium options)
  are ignored by PTK, previously their close was delayed while waiting for PTK and a misleading warning logged.
- PTK alerts with a captured message whose URL has an encoded hash (%23) in its path or query
  are raised on the correct URL, previously the URL was truncated at the encoded hash as if it were a fragment.

## 0.12.0 - 2026-12-16
### Added
- Support structured IAST v2/v3 finding imports and owner-bound publication acknowledgements.
- Require native browser-capture readiness before PTK-owned Selenium browsers begin scanning.
- Show the PTK rules in the Global Scan Policy Manager (read-only for now).
- The PTK rules and their alerts, including the example alerts, are tagged with the ZAP scan policy
  tags (e.g. POLICY_QA_STD), so that tag-based scan policies can select them.
- The alerts of the DAST rules which find the same issues as ZAP scan rules are tagged with
  TOOL_PTK_ZAP_DUP, so that they can be filtered out. These rules do not have the scan policy tags.

### Changed
- Bundle Full PTK 10.0.0 for Chromium and Firefox, including its updated DAST payloads and IAST/SAST catalogues.
- Keep an in-scope active-scan seed for context-only and multiple-start-node targets when the original host process identifies one safely.
- Depend on commonlib 1.45.0 or later.
- The PTK active scan rule no longer has the scan policy tags, the PTK rules have their own.

### Fixed
- Do not close ZAP browsers that are not owned by PTK when the global Selenium hook runs.
- Serve manual PTK configuration to unowned browsers without starting unattended scans.

## 0.11.0 - 2026-11-18
### Added
- Wait for authentication to finish before PTK starts, when the Client Spider is run as a user.

### Changed
- IAST scan to run in the active scan rule by default.

## 0.10.0 - 2026-09-17
### Added
- Added TAG_TOOL_PTK_PASSIVE_DEFAULT, TAG_TOOL_PTK_ACTIVE_DEFAULT tags.
- Added POLICY_DEV_FULL, POLICY_QA_STD, POLICY_QA_FULL, POLICY_SEQUENCE tags to the PTK Scan Rules alert (230000).
### Removed
- Action wait time, as the Client Spider defaults work much more effectively.

## 0.9.0 - 2026-09-01
### Changed
- Update the bundled OWASP Penetration Testing Kit browser extensions to the signed 9.9.9 store artifacts.
- Synchronize the ZAP DAST catalog and alert mappings with the DAST rulepack bundled in PTK 9.9.9.

## 0.8.0 - 2026-07-29
### Fixed
- Bug which breaks sites using Akamai Bot Manager 
- Ensure Top 10 alert tags have expected URLs.
- Avoid false Selenium configuration warnings on a clean ZAP profile for Chromium headless browsers and the Firefox headless XPI.

### Changed
- Depends on the Common Library add-on.

## 0.7.0 - 2026-06-29
### Changed
- Use client spider option to not crawl new content.
- Enable the active scan rule by default.
- Promote to beta.
- Added recommended rules option.

## 0.6.0 - 2026-06-13
### Changed
- Update Client Side Integration add-on usage to latest version.

## 0.5.0 - 2026-06-04
### Added
- Active scan rule "PTK Scan Rules" that runs all of the PTK scan rules enabled.

### Changed
- Updated OWASP Penetration Testing Kit browser extension to 9.9.7

## 0.4.0
### Added
- Keep browsers open while scanning in automation mode
- Help to explain how to set the options from the command line.

### Changed
- Options to save the rule settings by ID.

## 0.3.0
### Added
- Added mapping to and from ZAP alert ids and PTK module names
- Example alerts
- Raising ZAP alerts from PTK alerts

## 0.2.0
### Added
- Updated OWASP Penetration Testing Kit browser extension to 9.5.0

## 0.1.0
### Added
- Integration with OWASP Penetration Testing Kit browser extension
