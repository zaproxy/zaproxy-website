---
# This page was generated from the add-on.
title: AI Assisted Authentication
type: userguide
weight: 3
---

# AI Assisted Authentication

This [add-on](/docs/desktop/addons/authentication-helper/) adds a new authentication method which uses an LLM to drive a browser and login to the target website.


Unlike [Browser Based Authentication](/docs/desktop/addons/authentication-helper/browser-auth/), which relies on heuristics to find the username and password fields, this method
sends the LLM a description of the current page (URL, title, visible text and form elements) at each step and asks it to decide what to click, type
or select next, repeating until it detects that login has succeeded or failed (or a maximum number of turns is reached).


The **LLM Support** add-on must be installed and configured with a working provider, since it is used to drive the login flow.

## Hints

Some login flows have non-obvious steps that an LLM cannot infer just by looking at the page, for example choosing a specific option from a dropdown, or dismissing a cookie banner in a particular way. A free-text "Hints" field can be supplied (in the method's options or in the [Authentication Tester](/docs/desktop/addons/authentication-helper/auth-tester/) dialog) to give the LLM this kind of guidance, for example:

```
      Set the domain dropdown to Project1 before clicking Next.
```

## Converting to Client Script Authentication

Running the LLM to drive a browser on every authentication attempt would be slow and unreliable (since it depends on a third-party service). Instead, this method is only intended to be used once to work out how to login to a given page: while it drives the browser it records every successful action, and on success it automatically builds a Zest script from those actions and switches the context to use [Client Script Authentication](/docs/desktop/addons/authentication-helper/client-script/) with that script - which is then used for all subsequent (much faster and deterministic) authentication attempts. The script is used to log in straight away, if that fails the context is switched back to AI Assisted Authentication, so the next authentication attempt uses the LLM again rather than a script which does not work.


If a script with the same name already exists (for example because AI Assisted Authentication was run before against the same login page) it is
replaced.

## Diagnostics

If the "Diagnostics" option is selected (in the method's options, via "Record Diagnostics" in the [Authentication Tester](/docs/desktop/addons/authentication-helper/auth-tester/) dialog, or with the `diagnostics` parameter in the Automation Framework or API) then authentication diagnostics are recorded, in the same way as for [Browser Based Authentication](/docs/desktop/addons/authentication-helper/browser-auth/):

* A step for each turn, recorded after the LLM has replied, with a screenshot of the page and the HTTP messages sent by the browser.
* A step after every action the LLM asked for (including the actions that failed), with a screenshot and the element the action was performed on.
* An error step, if the LLM did not reply or its reply could not be understood.
* A step when the Zest script is generated, and the script itself.

The prompts sent to the LLM and its replies are recorded as synthetic HTTP messages in each turn's step, so they can be seen in any version of the diagnostics UI, are included in the [Authentication Report](/docs/desktop/addons/authentication-helper/auth-report-json/) with the other messages, and are added to the History tab when the diagnostics are imported:

* The request is a `POST` to the URL of the LLM provider, with the turn in the `X-ZAP-LLM-Turn` header. Its body contains the messages exactly as sent to the LLM, including the earlier messages of the conversation, each under a heading with its type (for example `=== SYSTEM ===`). The body is a plain text rendering of the messages, not the format the provider actually uses.
* The response contains the raw reply of the LLM, with the model, token counts and the state of the reply in `X-ZAP-LLM-*` headers. If the call to the LLM failed the response has the status code 999 and the reason in the body.

The username and password are never sent to the LLM, including when shown in the page or in errors, they are replaced with the `{{username}}` and `{{password}}` placeholders, in any case and also when URL-encoded (for example, in the URL of the page). The password is replaced wherever it is, while the username is replaced only when not part of a longer word (for example, the username `user` is not replaced in `username`). Each authentication starts a new conversation with the LLM. Note that, as with the other authentication methods, the diagnostics of the steps record the values of the fields, including the password.


The generated [Client Script Authentication](/docs/desktop/addons/authentication-helper/client-script/) method inherits the "Diagnostics" option, so diagnostics continue to be
recorded when the generated script is used.

## Automation Framework

AI Assisted Authentication can be configured in the environment section of an Automation Framework plan using:

```
      authentication:
        method: "ai"
        parameters:
          loginPageUrl:                 # String, the URL of the login page, mandatory
          browserId:                    # String, Browser Id to use, default: firefox-headless
          loginPageWait:                # Int, the time in seconds to wait after the login page has loaded, default: 5
          hint:                         # String, the free-text hint described above
          diagnostics:                  # Bool, enables the recording of diagnostic data, default: false
```


As with [Browser Based Authentication](/docs/desktop/addons/authentication-helper/browser-auth/), credentials are supplied under the user in the usual way:

```
      credentials:
        username: …
        password: …
```


Once AI Assisted Authentication succeeds it automatically switches the context to [Client Script Authentication](/docs/desktop/addons/authentication-helper/client-script/),
as described above. If you re-run the plan then the context will use the generated script rather than the LLM from that point onwards, unless
the context's authentication method is explicitly reset back to `"ai"`.

## API

AI Assisted Authentication can also be configured via the ZAP API using the `aiAssistedAuthentication` action of the `authentication` API, which takes the following parameters:

|      Name       | Mandatory |                               Description                                |
|-----------------|-----------|--------------------------------------------------------------------------|
| `loginPageUrl`  | Yes       | The URL of the login page.                                               |
| `browserId`     | No        | The browser to use, default: firefox-headless.                           |
| `loginPageWait` | No        | The time in seconds to wait after the login page has loaded, default: 5. |
| `hint`          | No        | The free-text hint described above.                                      |
| `diagnostics`   | No        | Whether diagnostics should be recorded, default: false.                  |


Note that due to restrictions in the core:

* Existing contexts are not updated in the GUI if you add or remove this add-on

This restriction will be addressed in a future release.


Latest code: [AiAssistedAuthenticationMethodType.java](https://github.com/zaproxy/zap-extensions/blob/main/addOns/authhelper/src/main/java/org/zaproxy/addon/authhelper/llm/AiAssistedAuthenticationMethodType.java)
