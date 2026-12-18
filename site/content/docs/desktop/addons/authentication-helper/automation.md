---
# This page was generated from the add-on.
title: Authentication Helper Automation Framework Support
type: userguide
weight: 7
---

# Authentication Helper Automation Framework Support

This add-on supports the Automation Framework.

## Job: diagnostics

The diagnostics job starts or stops plan-level recording of authentication related diagnostics. Recorded diagnostics appear in the Authentication Diagnostics UI and can be included in the [Authentication Report](/docs/desktop/addons/authentication-helper/reports/).


A plan may include multiple diagnostics jobs. Recording starts when `enabled` is `true`
and stops (and is persisted) when `enabled` is `false`.
If recording is still on at plan finish, it is stopped and persisted automatically.

```
  - type: diagnostics                  # Enable or disable plan-level diagnostics recording
    parameters:
      enabled:                         # Bool: If true, start diagnostics recording, default: false
      type:                            # String: omit for whole-plan recording, session_status for whole-plan recording with the auth report status from the requests made, or auth_on_failure / auth_failure_rolling to retain only failed authentication attempts
      count:                           # Int: number of failures to retain, only used by auth_failure_rolling, default: 5
```


By default (`type` omitted) the job records all traffic for the whole plan,
as described above. Setting `type` to `auth_on_failure` or
`auth_failure_rolling` switches to per-attempt recording instead: only failed authentication
attempts are retained (successes are discarded), either just the latest one, or the last `count`
of them. With `auth_on_failure`, to limit the stored data, only the last step and the error step (if any) are recorded, without the page elements or browser storage.


Setting `type` to `session_status` records all traffic for the whole plan, as when
`type` is omitted, but the authentication status of the [Authentication Report](/docs/desktop/addons/authentication-helper/reports/)
is given by whether the session was valid while the plan ran, instead of by the logins. This is useful when
the logins work but the requests made with the session might not, for example when importing or scanning an API.
The recorded messages are checked with the verification of the context:

* With a verification strategy which checks the requests or responses (for example "Every Response"), the messages in the context which are not authentication or verification requests are checked.
* With poll verification, the recorded polls to the poll URL of the context are checked.

Messages which match the logged in indicator are logged in, ones which match the logged out indicator are logged out, and ones which match neither are unknown. If only the logged in indicator is set, as in ZAP's own verification, the messages which do not match it are logged out, so we recommend setting both indicators. The authentication passes if there are logged in messages and none are logged out, the unknown ones do not change it. If only the logged out indicator is set, the unknown messages are considered authenticated, as ZAP does, so the authentication passes if there are unknown messages and none are logged out. Only the messages recorded since the job started recording are checked, not those of previous recordings. The report includes the number of messages in each state (`requests_loggedin`, `requests_loggedout` and `requests_unknown` summary items), and the failure reasons say if requests were not authenticated, or none were.


When ZAP finds that a request made as a user was not authenticated it authenticates again and sends the request
again, only the final response is recorded. With "Every Response" verification a request which succeeded after
authenticating again is logged in, while with poll verification every poll is recorded, so a session which was lost
and then authenticated again has a logged out poll and fails.
For APIs we recommend using a verification strategy which checks the responses ("Every Response") when possible,
as it checks the responses of the requests made, without extra requests.


The `session_status` type has the following restrictions:

* The authentication status only comes from the requests while the plan is recording with `session_status`, so the report job needs to run before the recording is stopped (by a `diagnostics` job with `enabled: false` or the end of the plan).
* The recorded messages do not include the user they were sent as, so requests in the context made without a user (for example a spider or a requestor job without a user, or fetching an API definition) are also checked, and can be logged out.
* Requests which could not be sent (for example a DNS failure or a timeout) are recorded with a synthetic `999` response, which is checked like any other response: if only the logged in indicator is set it is logged out, otherwise it is unknown.
* With poll verification only the polls to the poll URL of the context are checked, so if the context has no poll URL there is nothing to check and the authentication fails.
* It should not be used in the same plan as a `diagnostics` job with the `auth_on_failure` or `auth_failure_rolling` type for the same context, as the messages recorded are then handled (and possibly discarded) by that type, so they might not be checked.
* The report only gives the authentication status if the context has include regexes and ZAP's in-memory statistics are available, as for the other authentication methods.
* The context is identified by its name, so plans running at the same time with contexts of the same name share the recording start, the earliest is used.
* Each recorded message which is checked is read from the session, so the report takes longer with large recordings (for example including an active scan).


As the status does not depend on the logins, it also works for contexts with the "manual" authentication method,
which the Authentication Report otherwise does not assess, for example when the authentication header is a long lived
token added by a `replacer` job rule. Set the verification of the context to check the responses, as
there are no logins or users:

```
env:
  contexts:
    - name: "api"
      urls:
        - "https://api.example.com"
      authentication:
        method: "manual"
        verification:
          method: "response"
          loggedInRegex: '\Q 200 OK\E'
          loggedOutRegex: '\Q 401 Unauthorized\E'
jobs:
  - type: "diagnostics"
    parameters:
      enabled: true
      type: "session_status"
  - type: "replacer"
    rules:
      - description: "API token"
        url: 'https://api.example.com/.*'
        matchType: "req_header"
        matchString: "Authorization"
        matchRegex: false
        replacementString: "Bearer ${API_TOKEN}"
  # The jobs which access the API, then the report job, before the recording is stopped.
```


Enabling both this job and `env` authentication diagnostics (browser/client
`authentication.parameters.diagnostics`) in the same plan is not recommended and may cause
duplicate diagnostic records. Prefer using one diagnostics mechanism per plan.
