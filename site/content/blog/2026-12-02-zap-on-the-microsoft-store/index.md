---
title: "ZAP is now on the Microsoft Store"
summary: >
  ZAP is now available on the Microsoft Store, so you can install it on Windows directly from the store.
  This was only possible because the ZAP releases are now signed, which has also brought ZAP back to Homebrew on macOS.
type: post
images:
- https://www.zaproxy.org/blog/2026-12-02-zap-on-the-microsoft-store/images/zap-microsoft-store.png
tags:
- blog
- windows
- release
date: "2026-12-02"
authors:
- simon
---

ZAP is now available on the [Microsoft Store](https://apps.microsoft.com/detail/xpdl4vt8kk553t)!

If you use Windows then you can now find and install ZAP directly from the store, in the same way as any other Windows app.

### Why Now?

This was only possible because, as we announced in the [ZAP 2.17.1](/blog/2026-11-29-zap-2-17-1/) blog post,
the ZAP Windows and macOS releases are now signed.
The Microsoft Store requires apps to be signed, so until now this just wasn't an option for us.

You can of course still download ZAP from our [download page](/download/) if you prefer,
and those releases are signed as well.

### Back on Homebrew

The signing has also brought ZAP back to [Homebrew](https://formulae.brew.sh/cask/zap).
Homebrew no longer supports macOS apps that are not signed, so for a while you could not install ZAP that way.
Now that the macOS releases are signed, ZAP is available on Homebrew once again:

```
brew install --cask zap
```

### What About the Apple App Store?

Unfortunately we will not be able to add ZAP to the Apple App Store.

Apple does not allow App Store apps to download and install code which adds or changes their functionality.
That is exactly what the ZAP [Marketplace](/addons/) does - it lets you install new add-ons and update existing ones directly from within ZAP.
The add-ons are a core part of ZAP, and we are not going to remove the ability to install them.

The signed macOS releases mean that you should no longer need any workarounds to install ZAP on macOS,
so on macOS please use the [download page](/download/) or Homebrew.

Thank you to everyone who has asked for this over the years, and enjoy installing ZAP the easy way on Windows!
