---
title: "ZAP 2.17.1"
summary: >
  ZAP 2.17.1 has just been released. This is a security release which updates the JRE bundled with the macOS releases
  to fix Java4Shell, and it is also the first ZAP release with signed Windows and macOS packages.
images:
- https://www.zaproxy.org/blog/2026-11-29-zap-2-17-1/images/blog-2-17-1.png
type: post
tags:
- blog
- release
date: "2026-11-29"
authors:
- simon
---
ZAP 2.17.1 has just been [released](/docs/desktop/releases/2.17.1/)!

This is a security release. It also includes a change that many of you have been asking for over the years:
__signed Windows and macOS releases__ 🎉

This release was made possible thanks to [Checkmarx](https://checkmarx.com/) 
who employ 3 of the [Core Team](/docs/team/) to work fulltime on ZAP.

### JRE Update for macOS

The JRE included with the macOS releases has been updated to 17.0.21.1+2 to fix 
CVE-2026-114938, also known as [Java4Shell](https://java4shell.io/) or Java2Shell.

The vulnerability is in a hardware-accelerated Base64 decoder used by OpenJDK 17 and later runtimes.
It can only be exploited on x86-64 CPUs that support the relevant AVX-512 instructions, so Apple Silicon Macs are not affected.

If you are using ZAP on macOS, and especially on an Intel Mac, then we recommend that you update to ZAP 2.17.1.

The Windows and Linux releases do not include a JRE, so they use the Java version you have installed.
If you run ZAP on Java 17 or later then make sure your Java installation is up to date as well.

### Signed Windows and macOS Releases

The Windows and macOS releases are now signed.

This has been a long time coming. Windows signing was first requested back in 2017 in 
[#3337](https://github.com/zaproxy/zaproxy/issues/3337), and macOS signing in 2020 in 
[#6162](https://github.com/zaproxy/zaproxy/issues/6162).

Up until now Windows SmartScreen has warned you when you installed ZAP, and macOS Gatekeeper has blocked ZAP
as being "not from a verified developer". This meant that you had to use workarounds to install ZAP.
That should no longer be necessary.

A big thank you to Lior Poterman from the Checkmarx DevOps team for signing the releases!

### Release Notes

See the [release notes](/docs/desktop/releases/2.17.1/) for more details.

Thank you to everyone who contributed to this release.
