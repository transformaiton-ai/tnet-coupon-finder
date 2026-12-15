# Coupon Finder 1.0.0 · Pilot

The first release covers price monitors, deal sources, a local ALO command assistant, receipt text, a savings ledger, a practice tour and the desktop widget. Use the sample receipt to reproduce the $15 example. The two GIFs and demo show fictional offers.

## Validation

- Eight Node tests cover product words and exclusions, thresholds, schedules, receipts, structured prices, JSON, game deals and public-address handling.
- Chrome tests exercise the five-step tour, monitor changes, savings, storage after reload, custom sources, simulated network errors, duplicate suppression, RSS and Atom parsing, personalization and widget controls. Browser fallback launched locally with Node and Chrome.
- A Windows test install and repeat install used the cached shared runtime and a separate test folder. The shortcut was created. The Electron runtime exited during startup on the test host, including on its own version check. Native notification and always-on-top behavior and a full GitHub update remain unverified. Use browser mode if the desktop window does not open.
- macOS and Linux installers have not been run. Live feed checks could not be validated on the network-restricted test host. Feed presets are candidates, subject to availability and changes. Confirm successful results in Sources before relying on any schedule.
- The HELP destination is reserved for the planned tools page. GitHub documentation is available from Help separately.

## Scope and next steps

This pilot uses local filters. It does not route subscriptions, read AI balances, perform image OCR, scrape marketplaces, fill a cart or place orders. For v1.1, prioritize verified store connectors and coupon validation, receipt photo recognition, more flexible reminders and optional model connections with budget controls. Only count savings after checkout confirmation.
