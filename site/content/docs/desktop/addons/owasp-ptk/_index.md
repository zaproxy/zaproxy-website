---
# This page was generated from the add-on.
title: OWASP PTK
type: userguide
weight: 1
cascade:
  addon:
    id: ptk
    version: 0.13.0
---

# OWASP PTK

This add-on adds the [OWASP Penetration Testing Kit (PTK)](https://pentestkit.co.uk/) extension to Firefox, Chrome, and Edge when launched from ZAP.  
OWASP PTK is a browser-based application security tool that turns your browser into a comprehensive security testing platform.


For more details see the [OWASP PTK homepage](https://pentestkit.co.uk/).

## OWASP PTK Features

OWASP PTK provides:

* **DAST** - Dynamic Application Security Testing at runtime. Identify SQL injection, command injection, reflected/stored XSS
* **IAST** - Interactive Application Security Testing instruments your app at runtime - right in the browser - tracking taint flows and code execution
* **SAST** - Static Code Analysis for inline and external scripts flags unsafe patterns like `eval()`, `innerHTML` / `outerHTML` injection
* **SCA** - Find outdated or vulnerable packages
* **Request Builder** - Tamper any requests and/or run DAST attacks against a particular request
* **JWT Inspector** - Analyze, craft, and tamper with JSON Web Tokens
* **Dashboard** - One-click visibility into tech stacks, WAFs, security headers, crawled links, and authentication flows
* **Cookie Editor** - Add, edit, remove cookies or create rules to block and protect them
* **Automation** - Add the PTK to browser automation systems like Selenium to get security insight while running tests
* **Recording** - Macro and traffic recording with HAR file output

## ZAP Alerts

PTK will raise ZAP alerts for any issues it finds during a session. The full list of alerts raised by PTK is available at [https://www.zaproxy.org/alerttags/tool_ptk/](/alerttags/tool_ptk/).


All PTK alerts are tagged with **TOOL_PTK** . In addition, alerts raised by rules that are part of
the [recommended rule set](/docs/desktop/addons/owasp-ptk/ptk-options/#userecommendeddefaults) are also tagged with one of:

* **TOOL_PTK_PASSIVE_DEFAULT** — added to alerts raised by recommended SAST and IAST rules, which run passively (in the client spider).{#tool_ptk_passive_default}
{#tool_ptk_passive_default}
* **TOOL_PTK_ACTIVE_DEFAULT** — added to alerts raised by recommended DAST rules, which run as part of the PTK active scan rule.{#tool_ptk_active_default}
{#tool_ptk_active_default}

These tags make it easy to filter for the alerts that PTK raises by default, as opposed to those only raised when non-default (custom) rules have been enabled - see [OWASP PTK Options](/docs/desktop/addons/owasp-ptk/ptk-options/) for more details.


Alerts raised by DAST rules which duplicate ZAP's own scan rules are also tagged with:

* **TOOL_PTK_ZAP_DUP** — added to alerts raised by DAST rules which find the same issues as ZAP scan rules, so that they can be filtered out. These rules do not have any of the ZAP scan policy tags.{#tool_ptk_zap_dup}
{#tool_ptk_zap_dup}


The other PTK rules are also tagged with the ZAP scan policy tags (e.g. POLICY_QA_STD), so that tag-based scan policies
can select them.
The PTK active scan rule (230000) runs the DAST and IAST rules, so it has all of the scan policy tags used by
those rules - otherwise none of them would be run by a policy which selects them.


You can enable and disable OWASP PTK and other browser extensions via the Selenium Options page.


See also: [OWASP PTK Options](/docs/desktop/addons/owasp-ptk/ptk-options/)
