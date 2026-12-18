---
# This page was generated from the add-on.
title: Authentication Report - JSON
type: userguide
weight: 1
---

# Authentication Report - JSON

This is a specialized report which details how authentication handling worked for the given site. **Note** : In order to ensure the most helpful and realistic output users should ensure no other traffic is happening via ZAP at the same time that authentication diagnostics are being collected.

## Web Scanning Usage

You must specify the site you want the report for otherwise no data will be generated.


This report is designed to be run after attempting to access at least one authenticated URL with the
authentication method set up correctly and with valid credentials.  

Session handling and verification can be left as "autodetect" - this report will detail how effective that was.

## API Scanning Usage

The intended workflow is that an enabling diagnostics job be included, and an API definition import done with a limited number of messages. The report can then include the relevant summary and traffic details.

### Sections

| Section                                   | ID                         |
|:------------------------------------------|:---------------------------|
| Summary                                   | summary                    |
| Automation Framework Environment          | afenv                      |
| Statistics                                | statistics                 |
| Domains                                   | domains                    |
| Domains Partially Out of Scope            | domainspartiallyoutofscope |
| Domains Out of Scope                      | domainsoutofscope          |
| Diagnostics                               | diagnostics                |
| Automation Framework Plan for Diagnostics | diagnosticsafplan          |
| HTTP Messages for Diagnostics             | diagnosticsmessages        |
| Local Storage for Diagnostics             | diagnosticslocalstorage    |
| Screenshots for Diagnostics               | diagnosticsscreenshots     |
| Session Storage for Diagnostics           | diagnosticssessionstorage  |
| Web Elements for Diagnostics              | diagnosticswebelements     |
| ZAP Log File for Diagnostics              | diagnosticslogfile         |

### Summary

Summary items fall into two categories:

* **Pass/Fail items** : Use a boolean `passed` field to indicate success or failure.
* **Value-based items** : Use a numeric `value` field (count) instead of `passed`.

| Key                               | Passed      | Description                                                                                      |
|:----------------------------------|:------------|:-------------------------------------------------------------------------------------------------|
| auth.summary.auth                 | false       | Authentication failed                                                                            |
| auth.summary.auth                 | true        | Authentication appeared to work                                                                  |
| auth.summary.password             | false       | Password field not identified                                                                    |
| auth.summary.password             | true        | Password field identified                                                                        |
| auth.summary.session              | false       | Session Handling not identified                                                                  |
| auth.summary.session              | true        | Session Handling identified                                                                      |
| auth.summary.username             | false       | Username field not identified                                                                    |
| auth.summary.username             | true        | Username field identified                                                                        |
| auth.summary.verif                | false       | Verification URL not identified                                                                  |
| auth.summary.verif                | true        | Verification URL identified                                                                      |
| auth.summary.verif                | true        | Verification method identified (requests or responses verified, so there is no verification URL) |
| auth.summary.connection_successes | Value Based | Responses received                                                                               |
| auth.summary.connection_failures  | Value Based | Communication or network failures                                                                |
| auth.summary.requests_loggedin    | Value Based | Requests authenticated                                                                           |
| auth.summary.requests_loggedout   | Value Based | Requests not authenticated                                                                       |
| auth.summary.requests_unknown     | Value Based | Requests with an unknown authentication state                                                    |


The connection success and failure items use a numeric `value` instead of
`passed`. These counts reflect the overall results of network requests made while diagnostics are enabled,
including responses received and any network or communication failures. They are included whether or not a context
has authentication configured, as long as ZAP's in-memory statistics are available.


The requests items are only included when the `diagnostics` job records with the
`session_status` type (see [Automation Framework](/docs/desktop/addons/authentication-helper/automation/)), and also use a numeric
`value`: the number of requests (or polls, with poll verification) whose responses matched the logged in
indicator, the logged out indicator, or neither. The `auth.summary.auth` item is then given by these
requests, instead of by the logins: it passes if there are authenticated requests and none were not authenticated.
If the verification only has a logged out indicator the requests in an unknown state are considered authenticated,
as ZAP does.

#### Failure Details

The following failure detail items are used:

| Key                                    | Description                                                                            |
|:---------------------------------------|:---------------------------------------------------------------------------------------|
| auth.failure.overall                   | All authentication elements passed yet authentication was deemed a failure in the end. |
| auth.failure.pass_count                | No successful browser logins.                                                          |
| auth.failure.session_mgmt              | Failed to identify session management.                                                 |
| auth.failure.logged_in                 | No indication found of being logged in.                                                |
| auth.failure.login_failures            | One or more failed logins.                                                             |
| auth.failure.no_successful_logins      | No successful browser logins.                                                          |
| auth.failure.verif_ident               | Failed to identify verification URL.                                                   |
| auth.failure.verif_failed              | Authentication verification failed.                                                    |
| auth.failure.af_plan_errors            | There were Automation Framework plan errors.                                           |
| auth.failure.requests_logged_out       | One or more requests were not authenticated (`session_status` only).                   |
| auth.failure.no_authenticated_requests | No requests were authenticated (`session_status` only).                                |

### Automation Framework Environment

This is the [Automation Framework environment](/docs/desktop/addons/automation-framework/environment/) that can be used to recreate the context being tested.


If you have set the Session Management or Verification to "autodetect" and ZAP successfully detected them then the
environment will have been updated with the values that ZAP has detected.


The environment reflects the context used for the report. If several contexts are available, ZAP uses the one most
relevant to the report; otherwise the first context is included.

### Statistics

These are all of the statistics that have been recorded by ZAP.  
For more details of what they mean see [https://www.zaproxy.org/docs/internal-statistics/](/docs/internal-statistics/)

### Domains

This section contains an array with all the domains that were accessed while performing the authentication.

```
	"domains": [
		"https://www.example.org",
		"https://api.example.org"
	]
```

### Domains Partially Out of Scope

This section contains an array with the domains partially out of scope, that were accessed while performing the authentication. For example, when the context includes just a subset of the target (e.g. `https://www.example.org/frontend/`) and other resources were also accessed (e.g. `https://www.example.org/backend/`).

```
	"domainsPartiallyOutOfScope": [
		"https://www.example.org"
	]
```

### Domains Out of Scope

This section contains an array with the domains out of scope (context), that were accessed while performing the authentication.

```
	"domainsOutOfScope": [
		"https://api.example.org"
	]
```

### Diagnostics

The [Browser Based](/docs/desktop/addons/authentication-helper/browser-auth/) and [Client Script](/docs/desktop/addons/authentication-helper/client-script/) authentication methods allow to record diagnostic data, which can be included in the Authentication Report, to help diagnose authentication problems.


Diagnostic data can also be recorded with the [Authentication Tester Dialog](/docs/desktop/addons/authentication-helper/auth-tester/)
or the Automation Framework [diagnostics](/docs/desktop/addons/authentication-helper/automation/) job.


The report will contain an array of diagnostic objects, one for each recorded authentication attempt. The diagnostic objet has the authentication method used, the name of the context and user, the script if Client Script Authentication, the Automation Framework plan, and each step performed during the authentication.

```
	"diagnostics": [
		{
			"created": "0000-00-00T00:00:00.000000Z",
			"authenticationMethod": "Browser-based Authentication",
			"context": "Context Name",
			"user": "User Name",
			"script": "Script used by Client Script Authentication",
			"steps": [
				{ … }
			]
		}
	]
```


Each step has at least the URL and the description, it can, optionally, contain also the input element that's being acted upon (e.g. username field being filled).

```
	{
		"created": "0000-00-00T00:00:00.000000Z",
		"url": "http://example.com/login/",
		"description": "Auto Fill Username",
		"webElement": {
			"selector": {"type": "CSS", "value": "body > div > span > input"},
			"formIndex": 1,
			"attributeType": "text",
			"attributeId": "email",
			"attributeName": "email",
			"attributeValue": "",
			"text": "",
			"displayed": true,
			"enabled": true
		}
		…
	}
```

More data can be included in each step depending on the additional diagnostics sections enabled for the report.

The selector can be of type `CSS` or `XPATH` with the value containing the respective selector.


#### Automation Framework Plan for Diagnostics

When this section is enabled the diagnostic object can, optionally, include the Automation Framework plan used during the authentication.

```
	"diagnostics": [
		{
			…
			"afPlan": "Content Automation Framework Plan",
			…
		}
	]
```

#### HTTP Messages for Diagnostics

When this section is enabled the step can, optionally, include HTTP messages that were sent during the step. Each message contains the request/response headers and bodies, the name of the first context the message's URL matches, and whether the message matches that context's logged in and logged out indicators, tested as the context's verification strategy does (the request, the response, or both). The context and match fields are `null` when they could not be evaluated (no matching context, the indicator is not set, the verification is by polling or auto-detect, or the response is needed but missing).

```
	"messages": [
		{
			"created": "0000-00-00T00:00:00.000000Z",
			"context": "Context 1",
			"loggedInMatch": true,
			"loggedOutMatch": false,
			"requestHeader": "GET http://example.com/login HTTP/1.1",
			"requestBody": "",
			"responseHeader": "HTTP/1.1 200 OK",
			"responseBody": ""
		}
	]
```

#### Local Storage for Diagnostics

When this section is enabled the step can, optionally, include the browser's local storage.

```
	"localStorage": [
		{
			"created": "0000-00-00T00:00:00.000000Z",
			"key": "key",
			"value": "value"
		}
	]
```

#### Screenshots for Diagnostics

When this section is enabled the step can, optionally, include a screenshot of the page with the image data Base64 encoded.

```
	"screenshot": "…"
```

#### Session Storage for Diagnostics

When this section is enabled the step can, optionally, include the browser's session storage.

```
	"sessionStorage": [
		{
			"created": "0000-00-00T00:00:00.000000Z",
			"key": "key",
			"value": "value"
		}
	]
```

#### Web Elements for Diagnostics

When this section is enabled the step can, optionally, include all the input elements present in the page.

```
	"webElements": [
		{
			"selector": {"type": "XPATH", "value": "\/html\/body\/div\/input[4]"},
			"formIndex": 0,
			"attributeType": "text",
			"attributeId": "id",
			"attributeName": "name",
			"attributeValue": "",
			"text": "",
			"displayed": true,
			"enabled": true
		}
	]
```

#### ZAP Log File for Diagnostics

When this section is enabled a top level property is added to the report containing the contents of the log file.

```
	"logFile": "Log file content..."
```

### Sample

```
{
	"@programName": "ZAP",
	"@version": "Dev Build",
	"@generated": "Mon, 10 Feb 2025 17:27:23",
	"site":  "http:\/\/localhost:9091"
	,"summaryItems": [
		{
			"description": "Authentication appeared to work",
			"passed": true,
			"key": "auth.summary.auth"
		},
		{
			"description": "Username field identified",
			"passed": true,
			"key": "auth.summary.username"
		},
		{
			"description": "Password field identified",
			"passed": true,
			"key": "auth.summary.password"
		},
		{
			"description": "Session Handling identified",
			"passed": true,
			"key": "auth.summary.session"
		},
		{
			"description": "Verification URL identified",
			"passed": true,
			"key": "auth.summary.verif"
		}
	]
	,"failureReasons": [
		{
			"key": "auth.failure.no_successful_logins",
			"description": "No successful logins."
		}
	]
	,"afEnv": "env:\n  contexts:\n  - name: simple-json-bearer-cookie\n    urls:\n    - http:\/\/localhost:9091\/auth\/simple-json-bearer-cookie\n    includePaths:\n    - http:\/\/localhost:9091\/auth\/simple-json-bearer-cookie.*\n    authentication:\n      method: browser\n      parameters:\n        loginPageUrl: http:\/\/localhost:9091\/auth\/simple-json-bearer-cookie\/\n        loginPageWait: 5\n        browserId: firefox-headless\n        steps: []\n      verification:\n        method: poll\n        loggedInRegex: \\Q 200 OK\\E\n        loggedOutRegex: \\Q 403 Forbidden\\E\n        pollFrequency: 0\n        pollUnits: seconds\n        pollUrl: http:\/\/localhost:9091\/auth\/simple-json-bearer-cookie\/user\n        pollPostData: \"\"\n    sessionManagement:\n      method: headers\n      parameters:\n        Authorization: \"Bearer {%json:accesstoken%}\"\n        Cookie: \"token={%json:accesstoken%}\"\n    technology: {}\n    structure: {}\n    users:\n    - name: test\n      credentials:\n        password: password123\n        username: test@test.com\n  parameters: {}\n"
	,"statistics": [
		{
			"key": "stats.auth.browser.foundfields",
			"scope": "site",
			"site:" "https://www.example.org",
			"value": 1
		},
		{
			"key": "stats.auth.browser.passed",
			"scope": "site",
			"site:" "https://www.example.org",
			"value": 1
		},
		{
			"key": "stats.auth.configure.session.header",
			"scope": "global",
			"value": 1
		},
		{
			"key": "stats.auth.configure.verification",
			"scope": "global",
			"value": 1
		},
		{
			"key": "stats.auth.detect.auth.json",
			"scope": "global",
			"value": 5
		},
		{
			"key": "stats.auth.detect.session.accesstoken",
			"scope": "global",
			"value": 5
		},
		{
			"key": "stats.auth.detect.session.authorization",
			"scope": "global",
			"value": 1
		},
		{
			"key": "stats.auth.detect.session.token",
			"scope": "global",
			"value": 7
		},
		{
			"key": "stats.auth.session.set.header",
			"scope": "global",
			"value": 20
		},
		{
			"key": "stats.auth.sessiontoken.accesstoken",
			"scope": "site",
			"site:" "https://www.example.org",
			"value": 9
		},
		{
			"key": "stats.auth.sessiontoken.token",
			"scope": "site",
			"site:" "https://www.example.org",
			"value": 6
		},
		{
			"key": "stats.auth.sessiontokens.max",
			"scope": "global",
			"value": 2
		},
		{
			"key": "stats.auth.state.loggedin",
			"scope": "site",
			"site:" "https://www.example.org",
			"value": 2
		},
		{
			"key": "stats.auth.success",
			"scope": "site",
			"site:" "https://www.example.org",
			"value": 1
		}
	]
}
```
