---
title: "Contribute: Coding"
type: page
cascade:
  EditableContent: true
  addBreadcrumbs: true
---
There's always lots of coding to be done!

This can be one of the most rewarding ways to contribute to ZAP - just look at the 
ZAP [Student Hall of Fame](/student-hall-of-fame/) to see how many students have made major contributions to ZAP and where it's led them.

You don't have to be a student of course, anyone who know is interested will be able to help us out with the ZAP code base.

> [!IMPORTANT]
> See the [Developing ZAP in the LLM Age](/blog/2026-10-13-developing-zap-in-the-llm-age/) for an update on using LLMs with the ZAP codebase.

### Getting Started

You should start by becoming familiar with the ZAP Desktop app even if you plan to just help with automation - it is very difficult to improve something that you do not understand and the desktop is the best way to learn about the way ZAP works.

Once you have started to get familiar with it then you will need to set up a development environment - for that see the
[ZAP Developer Guide](/docs/developer/)

### Submitting Pull Requests

Before submitting a pull request (PR) please check that your changes follow our [Development Rules and Guidelines](/docs/developer/dev-rules-and-guidelines/).

For details of how we review PRs, including the labels we use to prioritise them, see the FAQ: [How do you review pull requests?](/faq/how-do-you-review-pull-requests/)

### What to Work On?

#### Good First Issues

If you are new to ZAP development then a good place to start is by fixing an issue labelled 
[good first issue](https://github.com/zaproxy/zaproxy/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22).

These are issues which we think are suitable for people new to ZAP development and which should be explained fairly well.

Do not be afraid to ask questions on a specific issue if anything is not clear to you.

#### Good Second Issues

Once you've made a small change to the ZAP source the next thing you can look at is an issue labelled 
[good second issue](https://github.com/zaproxy/zaproxy/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+second+issue%22).

These should still be relatively straightforward but they are likely to be a bit more challenging that the 'first' issues.

#### Scan Rules

Scan rules are such a good place to start that they have a page dedicated to them: [Contributing: Scan Rules](../scan-rules/).

#### Projects

We have a set of open issues labelled [project](https://github.com/zaproxy/zaproxy/issues?q=is%3Aopen+is%3Aissue+label%3A%22project%22+) - 
these are bigger changes which are more suitable for someone who is going to spend more time on ZAP.

If you have any other ideas for projects then feel free to get in touch with us to talk about them.

### The HUD

Most of the ZAP code base is written in Java.

The one major exception is the [Heads Up Display](https://github.com/zaproxy/zap-hud) which has a significant amount of JavaScript.

If you are looking for an unusual and innovative JavaScript project then have a look at that.