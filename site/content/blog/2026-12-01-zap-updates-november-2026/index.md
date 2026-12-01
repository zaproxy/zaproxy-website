---
title: "ZAP Updates - November 2026"
summary: >
  TODO
images:
- https://www.zaproxy.org/blog/2026-12-01-zap-updates-november-2026/images/zapbot-monthly-updates.png
type: post
tags:
- blog
- update
date: "2026-12-01"
authors:
- TODO
---

## Highlights
TODO

## Ongoing Work
TODO

## New Contributors
A very warm welcome to the people who started to contribute to ZAP this month!

TODO: Add from https://github.com/zaproxy/zap-core-help/pulls?q=is%3Apr+credits+is%3Aclosed

## GitHub Pulse
Here are some statistics for the two main ZAP repositories:

[zaproxy](https://github.com/zaproxy/zaproxy/pulse/monthly)  
Excluding merges, 13 authors have pushed 27 commits to main and 51 commits to all branches. On main, 47 files have changed and there have been 1,641 additions and 458 deletions.

[zap-extensions](https://github.com/zaproxy/zap-extensions/pulse/monthly)  
Excluding merges, 12 authors have pushed 86 commits to main and 86 commits to all branches. On main, 987 files have changed and there have been 41,538 additions and 4,344 deletions.

A total of [82 human PRs were merged](https://github.com/search?q=org%3Azaproxy+type%3Apr+-author%3Azapbot+-author%3Aapp%2Fdependabot+sort%3Aupdated-asc+closed%3A2026-11+is%3Amerged&type=pullrequests) on the ZAP repos.

## Released Add-ons - Full Changelog
In November 2026, we released updated versions of 13 add-ons:

##### Authentication Helper
**v0.44.0**  
Added
- AI Assisted Authentication
- Record requests whose sending failed (for example DNS failure) in the diagnostics, with a synthetic response describing the failure reason, when the network add-on supports it.
- Support for the Authentication Report with OAuth2.

Changed
- The Authentication Tester dialog now remembers the last authentication method used and selects it by default next time it's opened.
- With the `auth_on_failure` diagnostics type, the last step is also retained (with its screenshot), not just the error step.

Fixed
- Handle cookies without a value in Header Based Session Management.

##### Automation Framework
**v0.62.0**  
Added
- Support for AI assisted authentication.

Fixed
- Typos in help content.

##### Client Side Integration
**v0.35.0**  
Added
- Notify when browser is ready, once everything that runs on browser launch (e.g. authentication) has completed.
- Added method to get the user the scan is run as.

Fixed
- Typos in help content.

##### Common Library
**v1.45.0**  
Added
- Initial Global Scan Policy Manager API.

Changed
- Update dependencies.
- Maintenance changes.
- Updated Alert Tag and generic vulnerability links aligning with recent OWASP website changes.

Fixed
- Honour the Max-Age attribute, which takes precedence over Expires, when checking if a cookie is expired (Issue 9560).
- Fix Dice's coefficient implementation, previously strings differing only in their last character could be reported as fully similar (Issue 9568).

##### LLM Support
**v0.3.0**  
Fixed
- Support Google Gemini thought_signature in function call history (Issue 9530).

**v0.2.0**  
Fixed
- Use ZAP's networking instead of Java's when importing OpenAPI definitions from URLs (Issue 8987).

##### Linux WebDrivers
**v236**  
Changed
- Update ChromeDriver to 158.0.8127.88.

**v235**  
Changed
- Update ChromeDriver to 158.0.8127.36.

**v234**  
Changed
- Update ChromeDriver to 157.0.8103.78.

**v233**  
Changed
- Update ChromeDriver to 157.0.8103.50.

**v232**  
Changed
- Update ChromeDriver to 157.0.8103.38.

##### Network
**v0.33.0**  
Fixed
- Do not resolve host names locally when using a SOCKSv5 proxy with remote DNS resolution, regressed since the HTTP client update in version 0.30.0.
- Typos in help content.

##### Passive scanner rules
**v79**  
Added
- The Server Side Technology Version with Known Vulnerabilities scan rule now also detects nginx versions with known vulnerabilities.

Changed
- The Content Security Policy scan rule now also reports a missing or wildcard `base-uri` directive.
- Updated the Apache HTTP Server known vulnerabilities, and replaced non-breaking spaces in their descriptions.

Fixed
- Viewstate scan rule: reduce false positives for IP addresses, no longer matching assembly version numbers (e.g. `Version=12.0.0.0`), invalid addresses (e.g. `999.999.999.999`) or parts of longer dotted number sequences.

**v78**  
Changed
- Maintenance changes.
- Update dependency.
- Server Side Technology Version with Known Vulnerabilities scan rule to also check for Apache HTTP Server versions against the httpd project's CVE records.

##### Retire.js
**v0.69.0**  
Changed
- Maintenance changes.
- Updated with upstream retire.js pattern changes.

**v0.68.0**  
Changed
- Updated with upstream retire.js pattern changes.

##### Selenium
**v15.62.0**  
Changed
- Update Selenium to version 4.54.0.

**v15.61.0**  
Added
- Notify when browser is ready, once all of the launch hooks and synchronous scripts have completed.

Changed
- Update Selenium to version 4.53.0.

**v15.60.0**  
Changed
- Update Selenium to version 4.52.0.

Fixed
- Prevent an error on start up when the Firefox profiles directory cannot be read (e.g. due to a permissions issue), which could prevent other add-ons from loading.

##### Technology Detection
**v21.59.0**  
Changed
- Updated with enthec upstream icon and pattern changes.
- Simple DOM patterns are now only attempted against HTML responses, like DOM patterns.
- HTML patterns are no longer attempted against JavaScript, CSS, or JSON responses.
- Improved performance on large responses by parsing the response once per scan instead of once per technology.

Fixed
- Typos in help content.
- Match CSS patterns against the content of style elements instead of the whole response.

##### Windows WebDrivers
**v237**  
Changed
- Update ChromeDriver to 158.0.8127.88.

**v236**  
Changed
- Update ChromeDriver to 158.0.8127.36.

**v235**  
Changed
- Update ChromeDriver to 157.0.8103.78.

**v234**  
Changed
- Update ChromeDriver to 157.0.8103.50.

**v233**  
Changed
- Update ChromeDriver to 157.0.8103.38.

##### macOS WebDrivers
**v236**  
Changed
- Update ChromeDriver to 158.0.8127.88.

**v235**  
Changed
- Update ChromeDriver to 158.0.8127.36.

**v234**  
Changed
- Update ChromeDriver to 157.0.8103.78.

**v233**  
Changed
- Update ChromeDriver to 157.0.8103.50.

**v232**  
Changed
- Update ChromeDriver to 157.0.8103.38.

