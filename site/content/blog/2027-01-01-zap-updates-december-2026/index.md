---
title: "ZAP Updates - December 2026"
summary: >
  TODO
images:
- https://www.zaproxy.org/blog/2027-01-01-zap-updates-december-2026/images/zapbot-monthly-updates.png
type: post
tags:
- blog
- update
date: "2027-01-01"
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
Excluding merges, 6 authors have pushed 16 commits to main and 19 commits to all branches. On main, 53 files have changed and there have been 1,373 additions and 5,948 deletions.

[zap-extensions](https://github.com/zaproxy/zap-extensions/pulse/monthly)  
Excluding merges, 12 authors have pushed 69 commits to main and 69 commits to all branches. On main, 1,363 files have changed and there have been 40,310 additions and 4,455 deletions.

A total of [71 human PRs were merged](https://github.com/search?q=org%3Azaproxy+type%3Apr+-author%3Azapbot+-author%3Aapp%2Fdependabot+sort%3Aupdated-asc+closed%3A2026-12+is%3Amerged&type=pullrequests) on the ZAP repos.

## Released Add-ons - Full Changelog
In December 2026, we released updated versions of 31 add-ons:

##### Active scanner rules
**v85**  
Changed
- Update dependency.
- Updated alert reference links aligning with recent website changes.

##### Active scanner rules (alpha)
**v59**  
Changed
- Updated alert reference links aligning with recent website changes.

##### Active scanner rules (beta)
**v68**  
Changed
- Dependency update.
- Updated alert reference links aligning with recent OWASP website changes.

##### Authentication Helper
**v0.46.0**  
Added
- Diagnostics for AI Assisted Authentication, including screenshots of each page and action, and the LLM prompts and replies, which are added to the History tab when the diagnostics are imported.

Changed
- AI Assisted Authentication now logs in with the generated script straight away, which checks that the script works and provides the session. If the script does not work the context is switched back to AI Assisted Authentication.
- AI Assisted Authentication masks the username, in any case, shown in the page (URL query and fragment, title, text, and the fields' labels, placeholders, values and options, including URL-encoded) and in the errors of the actions before sending them to the LLM. The diagnostics record what was sent and received as it is.
- AI Assisted Authentication starts a new conversation with the LLM for each authentication.

Fixed
- The Authentication Report no longer reports "No successful logins" when the logins were successful on a domain other than the one of the context, for script based authentication, for example a third party domain used by the script.

**v0.45.0**  
Added
- Report failed authentication verification, including the verification request, in the diagnostics and the Authentication Report.
- Include the matching context and the logged in/out indicator matches for each message in the diagnostics of the Authentication Report.
- The `session_status` type of the `diagnostics` job, which records the whole plan and gives the authentication status of the Authentication Report from whether the requests made (or the polls, with poll verification) were authenticated, instead of from the logins.

Changed
- Log when authenticating in existing browsers in Browser and Client Script Based Authentication.

Fixed
- Detect authentication, session management, and verification requests from the Client Spider (Issue 9523).
- Report the pass count failure detail in the Authentication Report for browser based authentication, instead of for the other methods.
- Client Script Authentication did not use the credentials to identify the authentication request, so in multi-step logins the first step could be used instead.
- Browser and Client Script Based Authentication could not verify logins whose authentication request redirects, when verifying the responses.
- The messages of imported diagnostics were all shown as proxied, the authentication and manual requests are now shown as such.

##### Automation Framework
**v0.63.0**  
Added
- A Batch tab, which runs all, or one, of the plans in a directory, stopping at the first failure, and optionally starting a new session for each plan.
- The `-autorundir` command line option, which runs all of the plans in a directory and writes a summary, failing if any plan fails, with a new session for each plan.
- Support for the `diagnostics` parameter in AI Assisted Authentication, and saving AI Assisted Authentication to plans.

Changed
- Enablers for Global Scan Policy Manager.
- Depends on an updated version of the Common Library add-on.

Fixed
- The environment created from a context with manual authentication did not include the authentication method, only the verification.

##### Client Side Integration
**v0.37.0**  
Changed
- Expanded the recorder help with troubleshooting guidance.
- Updated Chrome and Firefox full extensions to v0.3.5.

**v0.36.0**  
Added
- Client passive scan rules are now shown in the Global Scan Policy Manager.

Changed
- Depend on newer version of Common Library add-on.
- Added OWASP Top Ten, WSTG and policy alert tags to the client passive scan rules.
- Set the browser page load timeout, when using the adaptive wait strategy, to twice the adaptive timeout, so that pages which never finish loading no longer delay the spider.
- No longer write the unused `localzapurl` item to the browser local storage on launch.

Fixed
- Clear the Client Map when the session changes in daemon/command line mode, it was only cleared when the GUI was shown.
- Wait for the browser to load the ZAP callback page when configuring the browser extension on launch, instead of failing if the page is not usable yet, for example in Firefox when the page load strategy is `none`.

##### Common Library
**v1.46.0**  
Changed
- Update dependencies.

##### Database
**v0.10.0**  
Changed
- Update dependencies.
- Maintenance changes.

##### Dev Add-on
**v0.11.0**  
Added

- Add more auth examples:
 - Login form with existing (invalid) values for the credentials.
 - A div that may obscure the login fields with all requiring scrolling.
 - Login with a non std header and unrelated (but required) cookies.
 - Login with no link to the login form. Access is only via a redirect to a one time URL.
 - Login with fields under shadow DOM.
 - Login where the session token is base64 encoded when passed to the browser.
 - HTML page with input elements added with increasing delays.
 - A mock MS online login.
 - Login using HTTP basic authentication.
 - A mock MS online login which uses a popup window.
 - A login which requires a client certificate.
 - A mock OAuth2 authorization server, supporting all four grant types (authorization code with PKCE, client credentials, password, and refresh token, with the refresh token rotated on every use), an RFC 7662 token introspection endpoint, plus a demo relying-party app. Optional test-only token request params (`expires_in`, `require_client_auth_method`, `simulate_error`, `refresh_error`, `revoke_refreshed`, `fail_after`, `omit_expires_in`) allow manually exercising token expiry, strict client authentication checking, refresh token failures, access tokens that are revoked after being refreshed, and failure responses that a real IdP can't be configured to produce on demand.
- The state of the test apps (e.g. the tokens issued) is reset when the ZAP session changes.
- A "full" app section with a simple form-based authenticated app containing injection vulnerabilities.
- Random pages (/rnd/simple) for testing spider scalability — configurable number of pages and links per page, generated on the fly.
- Allow other add-ons to plug their own test apps into the dev server (`ExtensionDev.getTestServer()`, `TestProxyServer.addDirectory` / `removeDirectory`).
- Allow test apps to stream responses, for example ones which trickle in or never finish, with a reusable `StreamPage`.
- Reusable pages and directory for token based test apps (`JsonTokenLoginPage`, `TokenVerificationPage`, `TokenProtectedPage`, `TokenAccessCountsPage`, `TokenAuthDirectory`), used by the OpenAPI simple auth app and the test apps of other add-ons. The `TokenAuthDirectory` has a config page (`TokenAuthConfigPage`) to reject all of the tokens after a number of authorised requests.
- Serve `.wsdl`, `.xml`, and `.graphql` static files with the appropriate content type.

Changed
- Update minimum ZAP version to 2.17.0.
- The static files of the test apps are now in `<ZAP home>/addOnData/dev/server` instead of `<ZAP home>/dev-add-on`.
- The OpenAPI simple auth app (`/api/openapi/simple-auth`) is a `TokenAuthDirectory`, with the access counts and config pages, and its definition has 3 operations (`GET`, `POST` and `PUT`).

##### GraalVM JavaScript
**v0.15.0**  
Changed
- Update dependencies.
- Formatted JavaScript files for consistency.

##### GraphQL Support
**v0.36.0**  
Added
- Allow to set the user in the Automation Framework graphql job, the requests are sent authenticated with the user.

Changed
- Depends on newer version of the Automation Framework add-on.
- Update dependency.
- Updated alert reference links aligning with recent OWASP website changes.

##### Import/Export
**v0.23.0**  
Added
- Allow to set the user in the Automation Framework import job, the requests are sent authenticated with the user.

Changed
- Correct the capitalization of the PCAP/PCAPNG import menu item (Issue 2000).
- Depends on newer version of the Automation Framework add-on.
- Maintenance changes.

Fixed
- Add the messages of the URLs import synchronously.

##### LLM Support
**v0.4.0**  
Changed
- Update dependencies.

##### Linux WebDrivers
**v239**  
Changed
- Update ChromeDriver to 159.0.8154.112.

**v238**  
Changed
- Update ChromeDriver to 159.0.8154.59.

**v237**  
Changed
- Update ChromeDriver to 158.0.8127.107.

##### MCP Integration
**v0.5.0**  
Fixed
- Set the correct `Content-Length` in JSON responses containing non-ASCII characters (Issue 9532).
- Decode request bodies as UTF-8 so non-ASCII tool arguments are not corrupted (Issue 9576).

##### Network
**v0.34.0**  
Added
- Allow handlers of the HTTP servers to stream responses, for responses that trickle in or are open for a long time. A `ChunkedOutputStream` is provided to send chunked responses.

Changed
- Update dependency.
- Maintenance change to update the request header if the send failed.

##### OAST Support
**v0.27.0**  
Fixed
- Generate Interactsh callback identifiers compatible with server 1.4.x.

##### OpenAPI Support
**v59**  
Changed
- Update reference to avoid redirect.
- Dependency update.

##### Passive scanner rules
**v81**  
Changed
- Updated nginx known vulnerabilities from the nginx security advisories.
- Updated Apache HTTP Server known vulnerabilities from the Apache HTTP Server project CVE records.
- Updated PHP known vulnerabilities from the php-src security advisories.
- The Server Side Technology Version with Known Vulnerabilities scan rule now uses the CVSS severity of the CVE for nginx vulnerabilities, as nginx no longer rates its own advisories. Vulnerabilities without a CVSS score keep their current severity, or are medium if new.

Fixed
- Improve JavaScript processing performance of the Information Disclosure - Suspicious Comments scan rule while retaining its existing comment extraction.
- Loosely Scoped Cookie scan rule no longer fails when the response also sets an invalid cookie or a cookie with the same name and no domain.
- HTTP Server Response Header scan rule: reduce false positives for Server headers that contain digits but no version number (e.g. `AmazonS3`, `CDN77-Turbo`) (Issue 9160).

**v80**  
Changed
- The Content Security Policy scan rule now:
    - also reports a missing or wildcard `base-uri` directive.
    - accepts commas in `meta` policies, treating each as a separate policy (as Chromium based browsers do, Firefox treats the content as a single policy) and notes this in the alerts.
    - reports, at Low threshold, `script-src` policies which include `'wasm-unsafe-eval'` (informational).
- The User Controlled Open Redirect scan rule now detects redirects with all redirection status codes (e.g. 303, 307, 308), not just 301 and 302.
- Update dependencies.
- Updated alert reference links aligning with recent OWASP website changes.

##### Passive scanner rules (alpha)
**v50**  
Changed
- Updated alert reference links aligning with recent OWASP website changes.
- Update dependency.

##### Postman Support
**v0.11.0**  
Added
- Allow to set the user in the Automation Framework postman job, the requests are sent authenticated with the user.

Changed
- Depends on newer version of the Automation Framework add-on.

##### Report Generation
**v0.47.0**  
Changed
- Update dependency.
- Correct accessors in report templates.

##### Retire.js
**v0.71.0**  
Changed
- Updated with upstream retire.js pattern changes.

**v0.70.0**  
Changed
- Updated with upstream retire.js pattern changes.
- Updated alert reference links aligning with recent OWASP website changes.

##### SAML Support
**v12**  
Changed
- Update the SAML Settings' buttons title capitalization (Issue 2000).
- Update dependency.

##### SOAP Support
**v33**  
Added
- Allow to set the user in the Automation Framework soap job, the requests are sent authenticated with the user.

Changed
- Depends on newer version of the Automation Framework add-on.

##### Selenium
**v15.63.0**  
Changed
- Update Selenium to version 4.55.0.

##### Spider
**v0.21.0**  
Changed
- Maintenance changes.
- Include cause of invalid URL in error message of Spider job.

Fixed
- Spider requests no longer have an empty `User-Agent` header when the `userAgent` job parameter is omitted or empty (Issue 9632), the Default User Agent from the Network add-on options is used. The job parameter is now deprecated and non-functional, and the undocumented Spider `userAgent` option (including the API action and view) was removed.

##### Technology Detection
**v21.60.0**  
Changed
- Updated with enthec upstream icon and pattern changes.
- Dependency update.

##### Windows WebDrivers
**v240**  
Changed
- Update ChromeDriver to 159.0.8154.112.

**v239**  
Changed
- Update ChromeDriver to 159.0.8154.59.

**v238**  
Changed
- Update ChromeDriver to 158.0.8127.107.

##### gRPC Support
**v0.3.0**  
Changed
- Update minimum ZAP version to 2.17.0.
- Update dependency.
- Maintenance changes.

##### macOS WebDrivers
**v239**  
Changed
- Update ChromeDriver to 159.0.8154.112.

**v238**  
Changed
- Update ChromeDriver to 159.0.8154.59.

**v237**  
Changed
- Update ChromeDriver to 158.0.8127.107.

