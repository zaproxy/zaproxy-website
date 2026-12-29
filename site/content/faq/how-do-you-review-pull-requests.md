---
title: "How do you review pull requests?"
type: faq
category: General Questions
weight: 2
---

We really appreciate all of the contributions we get, and we review every pull request (PR) we receive.

> [!NOTE]
> Please ask for an issue to be assigned to you before you start working on it, and do not submit a PR until it has been assigned to you.
> You should also always manually test your changes before submitting a PR - automated tests are important, but they are not a substitute for checking that your changes actually work in ZAP.

If you are new to contributing code to ZAP then see [Contribute: Coding](/docs/contribute/coding/), and before submitting a PR check that it follows our
[Development Rules and Guidelines](/docs/developer/dev-rules-and-guidelines/).

All PRs must be approved by 2 members of the ZAP core team before they can be merged.
This helps us keep ZAP stable and secure, but it does mean that reviewing PRs takes a significant amount of our time.

LLMs have made it much easier to write code, and as a result we are getting more PRs than ever before.
Reviewing them has become a bottleneck - we can't review PRs as fast as they are now being submitted.

### Initial LLM reviews

We will also use LLMs to carry out the initial review of contributor PRs.
This should give you useful feedback much sooner than if you had to wait for one of the core team, and should mean that your PR is in better shape by the time we review it.

LLMs can get things wrong, so please do not treat their reviews as definitive.
If you think anything in an LLM review is incorrect then please feel free to challenge it by replying to the review comment and explain why.
The LLM review does not replace the core team review - all PRs still need to be approved by 2 of the core team.

### Review labels

To help us decide which PRs to review first we use an LLM to classify contributor PRs and apply an initial set of labels.

The priority labels indicate how important we think the change is to ZAP and its users:

* [`review-priority:high`](https://github.com/zaproxy/zap-extensions/pulls?q=is%3Apr+state%3Aopen+label%3Areview-priority%3Ahigh)
* [`review-priority:medium`](https://github.com/zaproxy/zap-extensions/pulls?q=is%3Apr+state%3Aopen+label%3Areview-priority%3Amedium)
* [`review-priority:low`](https://github.com/zaproxy/zap-extensions/pulls?q=is%3Apr+state%3Aopen+label%3Areview-priority%3Alow)

The effort labels indicate how much work we think it will take to review and test the change:

* [`review-effort:low`](https://github.com/zaproxy/zap-extensions/pulls?q=is%3Apr+state%3Aopen+label%3Areview-effort%3Alow)
* [`review-effort:medium`](https://github.com/zaproxy/zap-extensions/pulls?q=is%3Apr+state%3Aopen+label%3Areview-effort%3Amedium)
* [`review-effort:high`](https://github.com/zaproxy/zap-extensions/pulls?q=is%3Apr+state%3Aopen+label%3Areview-effort%3Ahigh)

Each label above links to the open zap-extensions PRs which currently have that label.

The LLM will link to this FAQ when it sets the initial labels.

These labels are only an initial assessment, and the LLM will not always get them right.
If you think a label is wrong then please feel free to challenge it by commenting on the PR and explain why.
Any member of the core team can change the labels.

### Which PRs get reviewed first

We will prioritise reviewing the highest priority PRs, especially those that are the easiest to test.

So if you want your PR to be reviewed quickly then we recommend that you:

* Submit smaller PRs - if a change is large then consider splitting it into several smaller PRs which can be reviewed independently.
* Document your PR well - explain what the change does, why it is needed, and link to any related issues.
* Make your PR as easy to test as possible - include unit tests, automation framework plans, screenshots, and describe how we can test the change manually, for example with steps to reproduce and a suitable test app or URL.

PRs with a lower priority or which need a lot of effort to review will still be reviewed, but it is likely to take longer.
We still appreciate those contributions, but we have to be pragmatic.
