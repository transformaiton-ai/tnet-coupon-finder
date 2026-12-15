# TNet Coupon Finder with ALO

**Version 1.0.0 · desktop pilot from [Transformaiton.net](https://www.transformaiton.net/)**

Set a price for the item you actually want. ALO compares it with your usual price, counts shipping and helps you decide whether the offer is worth a look.

[Watch the one-minute narrated walkthrough](https://github.com/transformaiton-ai/tnet-coupon-finder/raw/refs/heads/main/media/demo.mp4) · [See a price alert](media/preview.gif) · [Ask ALO to change the limit](media/alo.gif)

![Practice with a 30 lb bag of dog food. The example saves $15.](media/preview.gif)

## Install

On your computer, enter this prompt in Claude Code or Codex.

```text
Setup github.com/transformaiton-ai/tnet-coupon-finder
```

For manual installation, download the [source ZIP](https://github.com/transformaiton-ai/tnet-coupon-finder/archive/refs/heads/main.zip) and extract it completely. On Windows 10 or 11 double-click **Setup-Windows.cmd**. On macOS and Linux run `bash install.sh` in the extracted directory. The installers use a shared, checksum-verified Electron runtime and provide desktop shortcuts. No npm install or administrator access is required. A new runtime download needs internet access.

### Browser fallback

If Electron can't open on your device, use Node.js 22 or later. On Windows, run **Browser-Mode.cmd**. On all platforms you can run `node app/browser.js` in the extracted folder, then open [the local app](http://127.0.0.1:19743/) in a browser. Keep the tab and terminal open. Press Ctrl+C to end the local server. Browser mode uses a separate browser profile, depends on browser timer and autoplay policies and cannot pin a native window or send native notifications. Update it by extracting the latest version and running the same command. Do not open index.html directly for automatic checks.

## Try a $15 saving

1. The first launch opens a five-step practice tour. Select each activity to try it. Use **Skip tour** or Escape to exit. Replay from **Take a tour**, **HELP** or by typing “tour” in ALO. **Practice** switches between examples and your saved workspace. Automatic checks pause for practice.
2. In practice, select **Dog food**. Your sample receipt was $64.99. The target is $55. Paw Pantry has the right 30 lb bag for $59.99 with a $10 code and free shipping. The smaller bag, different recipe and subscription offer are ineligible.
3. Choose **Play alert again** and **Preview cart**. Then ask ALO “Set target to $49” and choose **Apply**. The $49.99 offer no longer qualifies. Try “Why?” or “Show sources”.
4. Exit practice to save your own monitors. Enter required words and negative keywords, then your last price and target. Choose **Receipts** to paste one item and amount per line, such as `Salmon dog food 30 lb  64.99`. Simple TXT and CSV lines work too. Review individual items and repeat for additional monitors. Photos and PDFs require text extraction elsewhere.
5. Use **Sources** to choose a schedule for each feed. Use **Check now** to refresh immediately. Add a manual price from **Add offer** when a store requires login or a personal coupon. When reviewing a real offer, copy any available code and follow the store link. Check tax, inventory, variant and coupon eligibility yourself, then complete checkout there. **Log purchase** records what you paid and pauses that monitor. Resume it for the next refill.

![ALO adjusts the target after you confirm.](media/alo.gif)

## What runs automatically

- There are 12 feed presets. DealNews latest, 9to5Toys, CheapShark PC games and Hip2Save start enabled. The other eight are optional. Feed URLs and formats can change. Check timestamps, error messages and item counts before relying on a source. The 140 directory entries are manual links. Facebook Marketplace and Craigslist use their own search alerts. There is no marketplace scraping.
- Each enabled source checks once initially and then daily at 09:00 by default. Set a different local time, three evenly spaced checks a day or hourly. Monitors run on their own schedules over the latest successful results. Use matching cadences for fresh prices. The scheduler checks once per minute while the computer is awake and the app is open, including minimized. A missed check runs after wake. Closing the app stops checks.
- **For you** ranks exact word matches first, then liked words and offers with known prices or codes. Edit interests or hide deals. This is local keyword matching. No AI token balance, model API, paid service or subscription is needed. Using an assistant for setup can count against the assistant's plan.
- Matching is based on required and excluded title words. Check product numbers and terms. Missing delivery costs, ambiguous discounts, membership requirements and unknown prices need review. Only eligible totals strictly below the baseline and at or below the target trigger a price alert. Matching does not guarantee a product identity or live checkout price. Stale fetched results and manual prices expire from comparisons after 24 hours. Monitors and the ledger persist. Native alerts require OS notification access. Use the speaker control to mute and the operating system’s reduced-motion option for a quiet visual experience.

## Compatible sources

Use authorized, public HTTPS sources only. Paste an RSS/Atom URL, a simple USD deal feed or a product page containing supported USD Product JSON-LD. Dynamic rendering, cookies, logins, complex promotions and unsupported schemas may require a manual visit. The app does not execute site scripts. Custom feeds are limited to 3 MB and up to 100 items per source. Only use sources that permit scheduled checks. Do not supply account tokens or private links.

An example of a JSON entry for testing your own feed follows. Prices are in US dollars. Use a final item price after any advertised discount. A code is informational and is never subtracted twice.

```json
[{"title":"Harbor Hound salmon rice 30 lb","url":"https://example.org/bag","currency":"USD","price":49.99,"shipping":0,"code":"BAG10"}]
```

## Data and updates

Preferences, interests, monitors, cached offers and savings stay in local storage on this computer. The receipt text is not uploaded by the app. Enabled sources see normal web requests, including your IP. GitHub serves installer and update downloads. Store links open in your browser. There is no advertising tracker or automatic order placement. Use **UPDATE TO LATEST** in the desktop footer and confirm to run the installed update script. Rerunning the installer also replaces app files. Retain the same profile and install path. Clearing browser or desktop profile data removes that profile’s saved items.

Uninstall with `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\install.ps1 -Uninstall` or `bash install.sh --uninstall` from the source folder. Browser mode can be closed without installing anything.

## Validation and attribution

Run `node --test tests/engine.test.js`. For the optional interface regression suite, install Python Playwright with Chrome available and run `python tests/interface.py`. The suite uses isolated data and mocked network responses. See [release notes](RELEASE.md) for coverage and limitations.

Transformaiton provides the TNet installers, branding and ALO artwork. See [LICENSE](LICENSE). Third-party store names and content belong to their owners. [DealNews feeds](https://www.dealnews.com/pages/rss.html) and the [CheapShark API](https://apidocs.cheapshark.com/) provide links to their own offers. Listings link back to the original source. No third-party endorsement is implied.
