---
# This page was generated from the add-on.
title: Client Side Integration
type: userguide
weight: 2
---

# Recording Client Side Scripts

The ZAP Browser extensions allow you to record all of the actions you take in the browser as a Zest script. They can be used to record things like authentication scripts or other complex interactions. Zest scripts can be replayed in ZAP, whether in the desktop or in automation.


The "full" ZAP Browser Extension is automatically added to Firefox and Chrome browsers launched from ZAP.


You can also manually install these add-on, or the cut down "Browser Recorder" extensions:

* Firefox [ZAP by Checkmarx Browser Extension](https://addons.mozilla.org/en-GB/firefox/addon/zap-browser-extension)
* Firefox [ZAP by Checkmarx Browser Recorder](https://addons.mozilla.org/en-GB/firefox/addon/zap-by-checkmarx-recorder/)
* Chrome [ZAP by Checkmarx Browser Extension](https://chromewebstore.google.com/detail/zap-by-checkmarx-browser/cgkggmillbmmpokepnicllalaohphffo)
* Chrome [ZAP by Checkmarx Browser Recorder](https://chromewebstore.google.com/detail/zap-by-checkmarx-recorder/belmenkmkfloppjbbgibipmgcmnkaiki)
* Edge [ZAP by Checkmarx Browser Recorder](https://microsoftedge.microsoft.com/addons/detail/zap-by-checkmarx-recorder/okgkpllibfpmngdhhponlojjgeabfeee)

The Browser Recorder extension only allows you to record a Zest script and will not attempt to communicate with ZAP.


The ZAP Browser extensions all include detailed help via the popup panel.

## Recording from ZAP

The easiest way to record a client side script from ZAP is to use the "Record Zest Script" dialog.  
You will need to change the "Record Type" to "Client (browser) side script" and supply a valid URL.  
ZAP will launch your chosen browser and record the Zest statements in the Script Console as you perform actions in the browser.

## Troubleshooting

If you have any problems recording or replaying client side scripts then see [Troubleshooting Client Side Scripts](/docs/desktop/addons/client-side-integration/record-troubleshooting/) for advice on how to find out what is going wrong, how to fix the most common problems, and what to collect if you need to report a bug to us.
